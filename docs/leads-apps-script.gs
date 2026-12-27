/**
 * Saves demo requests from the Kite & Click website to this Google Sheet and
 * emails you about each one. Setup steps: docs/leads-setup.md
 *
 * Your email address goes in Project Settings > Script Properties as
 * ALERT_EMAIL, not in this file.
 */

var SHEET_NAME = 'Leads';
var HEADERS = ['Date (Asia/Kolkata)', 'WhatsApp', 'Page', 'Source', 'Referrer', 'Status', 'Notes'];
var MAX_LENGTH = 300;

/** Runs each time the website sends a lead. */
function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var whatsapp = clean(data.whatsapp);

    // Bots fill in the hidden "website" field. People never see it.
    if (clean(data.website) || !/^\+\d{8,15}$/.test(whatsapp)) return reply('ignored');

    var lead = {
      date: Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyy-MM-dd HH:mm:ss'),
      whatsapp: whatsapp,
      page: clean(data.page),
      source: clean(data.source),
      referrer: clean(data.referrer)
    };

    saveLead(lead);
    sendAlert(lead);
    return reply('ok');
  } catch (error) {
    // See these under Executions in the Apps Script editor.
    console.error(error);
    return reply('error');
  }
}

/** Open the web app URL in a browser to check that it is running. */
function doGet() {
  return reply('The Kite & Click leads receiver is running.');
}

/**
 * Run this once from the editor. It asks for the permissions the script needs,
 * then adds a test row and sends a test alert.
 */
function sendTestLead() {
  var lead = {
    date: Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyy-MM-dd HH:mm:ss'),
    whatsapp: '+910000000000',
    page: 'TEST: delete this row',
    source: '',
    referrer: ''
  };
  saveLead(lead);
  sendAlert(lead);
}

function saveLead(lead) {
  // One lead at a time, so two visitors can't write to the same row.
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var sheet = getLeadsSheet();
    var row = [lead.date, lead.whatsapp, lead.page, lead.source, lead.referrer, 'New', ''];
    var range = sheet.getRange(sheet.getLastRow() + 1, 1, 1, row.length);
    range.setNumberFormat('@'); // plain text
    range.setValues([row.map(asText)]);
    SpreadsheetApp.flush();
  } finally {
    lock.releaseLock();
  }
}

/** Finds the Leads tab. Creates the tab and its headers if they are missing. */
function getLeadsSheet() {
  var spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = spreadsheet.getSheetByName(SHEET_NAME) || spreadsheet.insertSheet(SHEET_NAME);

  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

/** A failed email never loses the lead, because the row is already saved. */
function sendAlert(lead) {
  try {
    var email = PropertiesService.getScriptProperties().getProperty('ALERT_EMAIL');
    if (!email) {
      console.warn('ALERT_EMAIL is not set in Script Properties, so no alert was sent.');
      return;
    }

    var link = 'https://wa.me/' + lead.whatsapp.replace(/\D/g, '');
    var details = [
      ['WhatsApp', lead.whatsapp],
      ['Time', lead.date + ' (India)'],
      ['Page', lead.page],
      ['Source', lead.source],
      ['Referrer', lead.referrer]
    ].filter(function (item) {
      return item[1];
    });

    MailApp.sendEmail({
      to: email,
      subject: 'New demo request: ' + lead.whatsapp,
      body: details.map(function (item) {
        return item[0] + ': ' + item[1];
      }).join('\n') + '\n\nOpen the chat: ' + link,
      htmlBody:
        details.map(function (item) {
          return '<b>' + item[0] + ':</b> ' + escapeHtml(item[1]);
        }).join('<br>') +
        '<p><a href="' + link + '">Open the chat on WhatsApp</a></p>'
    });
  } catch (error) {
    console.error(error);
  }
}

/** Turns anything into trimmed text of at most 300 characters. */
function clean(value) {
  if (value === null || value === undefined) return '';
  return String(value).trim().slice(0, MAX_LENGTH);
}

/** Stops the Sheet from running a value as a formula. */
function asText(value) {
  return /^[=+\-@]/.test(value) ? "'" + value : value;
}

function escapeHtml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function reply(text) {
  return ContentService.createTextOutput(text);
}
