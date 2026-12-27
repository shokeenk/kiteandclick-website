# Save website leads to a Google Sheet

This makes every number from the demo form land in your own Google Sheet, with an email alert for each one. It takes about 15 minutes, and you only do it once.

## 1. Create the Sheet

1. Sign in to the Google account that should own the leads.
2. Open https://sheets.new to create a new Sheet.
3. Click "Untitled spreadsheet" at the top left and name it `Kite & Click leads`.

You don't need to add any columns. The script makes a "Leads" tab for you.

## 2. Paste the script

1. In the Sheet, click **Extensions > Apps Script**. A code editor opens in a new tab.
2. Delete everything in the editor.
3. Open [leads-apps-script.gs](leads-apps-script.gs), copy all of it, and paste it into the editor.
4. Click the **Save** icon.

## 3. Set the email address for alerts

1. On the left side of the editor, click the gear icon, **Project Settings**.
2. Scroll down to **Script Properties** and click **Add script property**.
3. In **Property**, type `ALERT_EMAIL`.
4. In **Value**, type the email address that should get the alerts.
5. Click **Save script properties**.

## 4. Test it and give permission

1. On the left, click the **Editor** icon (`< >`).
2. In the toolbar above the code, choose **sendTestLead** from the function list, then click **Run**.
3. Google asks for permission. Click **Review permissions** and choose your account.
4. You may see "Google hasn't verified this app". That is normal for a script you added yourself. Click **Advanced**, then **Go to (project name)**.
5. Allow the permissions. The script needs them to write to the Sheet and send you email.
6. Go back to your Sheet. There should be a "Leads" tab with one test row, and a test email in your inbox. Check spam if you don't see it.
7. Delete the test row.

## 5. Put the script online

1. In the Apps Script editor, click **Deploy > New deployment**.
2. Next to **Select type**, click the gear icon and choose **Web app**.
3. Set **Execute as** to **Me**.
4. Set **Who has access** to **Anyone**. Don't choose "Anyone with Google account", or your visitors' leads won't get through.
5. Click **Deploy**.
6. Copy the **Web app URL**. It starts with `https://script.google.com/macros/s/` and ends with `/exec`.
7. To check it, open that URL in a private browser window. You should see "The Kite & Click leads receiver is running."

"Anyone" lets the website send leads in. It doesn't let anyone open or read your Sheet.

## 6. Connect the website

1. Open https://dashboard.render.com and click **kiteandclick-website**.
2. Click **Environment** in the left menu.
3. Add an environment variable. The key is `VITE_LEADS_URL` and the value is the web app URL you copied.
4. Save, and choose the option that rebuilds and deploys the site. If it doesn't deploy by itself, click **Manual Deploy > Deploy latest commit**.

The website only picks up the new value when it is rebuilt.

## 7. Check it for real

1. When the deploy has finished, open https://kiteandclick.com on your phone.
2. Enter your own number and tap **Get my free demo**. WhatsApp opens.
3. Go back without pressing send. A new row should be in the Sheet within a few seconds, along with an email alert.

## If something doesn't work

- **No row in the Sheet:** in the Apps Script editor, click **Executions** on the left. If nothing is listed, check that `VITE_LEADS_URL` on Render ends with `/exec`, that access is set to **Anyone**, and that the site was redeployed.
- **A row but no email:** check the spelling of `ALERT_EMAIL` in Script Properties. Google also limits how many emails a script can send each day, but the rows are still saved.
- **You changed the script:** saving isn't enough. Click **Deploy > Manage deployments**, click the pencil icon, set **Version** to **New version** and click **Deploy**. The URL stays the same.

The script puts an apostrophe in front of values that start with `+`, `=`, `-` or `@`, so the Sheet treats them as text and never runs them as a formula. If you can see it next to a number, that is normal.

Use the **Status** and **Notes** columns however you like. The script never changes a row after adding it.
