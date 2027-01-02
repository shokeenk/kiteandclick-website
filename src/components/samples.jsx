// The pictures beside the headlines on the service pages. They are drawn in
// code, use made-up sample content and say so. Keep prices, people's names and
// results out of them.

function SampleCard({ title, note, children }) {
  return (
    <figure className="flex flex-col gap-4 rounded-[24px] bg-ink p-[18px] md:gap-5 md:rounded-[28px] md:p-7">
      <figcaption className="flex items-center justify-between gap-3 text-[13px] font-medium text-white md:text-[14px]">
        <span>{title}</span>
        <span className="text-ondark-soft">{note}</span>
      </figcaption>
      {children}
    </figure>
  )
}

const chat = [
  { from: 'customer', text: 'Hi, do you have a slot tomorrow evening?' },
  { from: 'bot', text: 'Yes, 5:30 and 6:15 are free tomorrow. Which one suits you?' },
  { from: 'customer', text: '6:15 please' },
  { from: 'bot', text: "Done. You're booked for 6:15 pm, and we'll remind you an hour before." },
]

export function WhatsAppSample() {
  return (
    <SampleCard title="A booking while you work" note="Sample chat">
      <ol className="flex flex-col gap-2.5 rounded-[16px] bg-canvas p-4 text-[15px] leading-[1.45] md:p-5">
        {chat.map(({ from, text }) => (
          <li
            key={text}
            className={`max-w-[84%] rounded-[16px] px-4 py-3 ${
              from === 'bot'
                ? 'self-end rounded-br-[4px] bg-accent text-white'
                : 'self-start rounded-bl-[4px] bg-white'
            }`}
          >
            <span className="sr-only">{from === 'bot' ? 'Automatic reply: ' : 'Customer: '}</span>
            {text}
          </li>
        ))}
      </ol>
      <div className="flex items-center gap-3.5 rounded-[16px] border border-white/15 px-4 py-3.5 text-[14px] leading-[1.45] text-ondark md:px-5">
        <span className="size-2 shrink-0 rounded-full bg-brand" />
        <p>
          <span className="font-medium text-white">New booking.</span> Tomorrow, 6:15 pm. Nobody had
          to type a word.
        </p>
      </div>
    </SampleCard>
  )
}

export function GoogleSample() {
  return (
    <SampleCard title="What a customer sees" note="Sample listing">
      <div className="flex flex-col gap-4 rounded-[16px] bg-white p-4 md:p-6">
        <p className="flex items-center gap-3 rounded-full border border-line px-4 py-3 text-[15px]">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            aria-hidden="true"
            className="shrink-0 text-muted-light"
          >
            <path d="M16.5 16.5L21 21M18 10.5a7.5 7.5 0 11-15 0 7.5 7.5 0 0115 0z" />
          </svg>
          physiotherapy near me
        </p>
        <div className="flex flex-col gap-4 rounded-[16px] bg-canvas p-5">
          <div className="flex flex-col gap-1">
            <p className="font-heading text-[22px] font-medium tracking-[-0.02em]">Your business</p>
            <p className="text-[14px] leading-[1.5] text-body">Physiotherapy clinic · Delhi</p>
            <p className="text-[14px] leading-[1.5] text-body">
              <span className="font-medium text-accent">Open</span> · Closes 7 pm
            </p>
          </div>
          <ul className="flex flex-wrap gap-2 text-[14px] font-medium text-accent">
            {['Call', 'Directions', 'Website'].map((label) => (
              <li key={label} className="rounded-full border border-line-strong bg-white px-4 py-2">
                {label}
              </li>
            ))}
          </ul>
        </div>
        <div aria-hidden="true" className="flex flex-col gap-2.5 px-1 pb-1">
          <span className="h-2.5 w-2/5 rounded-full bg-line" />
          <span className="h-2.5 w-4/5 rounded-full bg-canvas" />
          <span className="h-2.5 w-3/5 rounded-full bg-canvas" />
        </div>
      </div>
    </SampleCard>
  )
}

const fees = [
  { student: 'Roll no. 11', batch: 'Morning', status: 'Paid' },
  { student: 'Roll no. 12', batch: 'Morning', status: 'Reminder sent' },
  { student: 'Roll no. 13', batch: 'Evening', status: 'Due Friday' },
  { student: 'Roll no. 14', batch: 'Evening', status: 'Paid' },
]

export function DashboardSample() {
  return (
    <SampleCard title="Fees this month" note="Sample screen">
      <div className="overflow-hidden rounded-[16px] bg-white">
        <ul className="flex gap-5 border-b border-line px-5 pt-4 text-[14px] font-medium text-muted md:px-6">
          {['Fees', 'Attendance', 'Batches', 'Reports'].map((tab, index) => (
            <li
              key={tab}
              className={`pb-3 ${index === 0 ? 'border-b-2 border-accent text-ink' : ''} ${index === 3 ? 'max-sm:hidden' : ''}`}
            >
              {tab}
            </li>
          ))}
        </ul>
        <table className="w-full text-left text-[14px] md:text-[15px]">
          <thead className="sr-only">
            <tr>
              <th scope="col">Student</th>
              <th scope="col">Batch</th>
              <th scope="col">Fee</th>
            </tr>
          </thead>
          <tbody>
            {fees.map(({ student, batch, status }) => (
              <tr key={student} className="border-b border-line last:border-b-0">
                <td className="py-4 pl-5 font-medium md:pl-6">{student}</td>
                <td className="px-2 py-4 text-body">{batch}</td>
                <td
                  className={`py-4 pr-5 text-right font-medium md:pr-6 ${status === 'Paid' ? 'text-muted' : 'text-accent'}`}
                >
                  {status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="px-1 text-[14px] leading-[1.45] text-ondark">
        Parents get the reminder on WhatsApp. You see who still has to pay.
      </p>
    </SampleCard>
  )
}
