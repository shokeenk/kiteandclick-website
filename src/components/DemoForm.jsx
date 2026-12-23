import { useRef, useState } from 'react'
import { demoRequestUrl } from '../config.js'
import { parseIndianMobile } from '../lib/phone.js'
import { sendLead } from '../lib/sendLead.js'
import ArrowIcon from './ui/ArrowIcon.jsx'

function openWhatsApp(url) {
  const tab = window.open(url, '_blank')
  if (tab) tab.opener = null
  // Pop-up blocked, as in some in-app browsers: use this tab instead.
  else window.location.assign(url)
}

export default function DemoForm() {
  const inputRef = useRef(null)
  const [number, setNumber] = useState('')
  const [error, setError] = useState('')
  const [sentUrl, setSentUrl] = useState('')

  function handleChange(event) {
    setNumber(event.target.value)
    setError('')
    setSentUrl('')
  }

  function handleSubmit(event) {
    event.preventDefault()
    const mobile = parseIndianMobile(number)

    if (!mobile) {
      setSentUrl('')
      setError(
        number.trim()
          ? 'Enter a valid 10-digit Indian mobile number, like 98123 45678.'
          : 'Enter your WhatsApp number.',
      )
      inputRef.current.focus()
      return
    }

    const url = demoRequestUrl(mobile)
    setError('')
    setSentUrl(url)
    sendLead(mobile)
    openWhatsApp(url)
  }

  const border = error
    ? 'border-error'
    : 'border-line has-[input:focus-visible]:border-accent'
  // The ring goes around the visible field: the label on phones, the pill above.

  // From 768px the form itself is the pill, and messages hang below it so
  // the hero doesn't move when they appear.
  return (
    <form
      id="demo"
      noValidate
      onSubmit={handleSubmit}
      className={`relative flex scroll-mt-[30vh] flex-col gap-2.5 md:flex-[0_1_552px] md:flex-row md:items-center md:gap-2 md:rounded-full md:border md:bg-white md:py-1.5 md:pr-1.5 md:pl-6 md:has-[input:focus-visible]:outline-2 md:has-[input:focus-visible]:outline-offset-3 md:has-[input:focus-visible]:outline-accent ${border}`}
    >
      <label
        className={`flex min-w-0 flex-col gap-1 text-[11px] font-semibold tracking-[0.08em] text-muted-light uppercase max-md:rounded-[20px] max-md:border max-md:bg-white max-md:px-5 max-md:py-3 max-md:has-[input:focus-visible]:outline-2 max-md:has-[input:focus-visible]:outline-offset-3 max-md:has-[input:focus-visible]:outline-accent md:flex-auto md:gap-0.5 ${border}`}
      >
        Your WhatsApp number
        <input
          ref={inputRef}
          type="tel"
          name="whatsapp"
          autoComplete="tel"
          placeholder="98xxx xxxxx"
          value={number}
          onChange={handleChange}
          aria-required="true"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'demo-error' : undefined}
          className="min-w-0 text-[17px] font-medium tracking-normal text-ink normal-case outline-none placeholder:text-[#757575]"
        />
      </label>
      {error && (
        <p
          id="demo-error"
          role="alert"
          className="px-5 text-[14px] leading-[1.4] font-medium text-error md:absolute md:inset-x-0 md:top-full md:mt-2.5 md:px-6"
        >
          {error}
        </p>
      )}
      <button
        type="submit"
        className="flex shrink-0 cursor-pointer items-center justify-between gap-3 rounded-full bg-ink py-[15px] pr-4 pl-6 text-[16px] font-semibold text-white md:py-4 md:pr-[18px]"
      >
        Get my free demo
        <span className="inline-flex size-[30px] items-center justify-center rounded-full bg-white text-ink">
          <ArrowIcon />
        </span>
      </button>
      <div className="md:absolute md:inset-x-0 md:top-full md:px-6">
        <p className="mt-0.5 text-center text-[13px] text-muted md:hidden">
          Free. No payment to see your demo.
        </p>
        <div role="status">
          {sentUrl && (
            <p className="mt-3 text-center text-[14px] leading-[1.4] font-medium text-accent md:mt-2.5 md:text-left">
              Almost done! Press send in WhatsApp and we&apos;ll reply within a few hours.{' '}
              <a href={sentUrl} target="_blank" rel="noopener" className="underline underline-offset-2">
                Open WhatsApp again
              </a>
            </p>
          )}
        </div>
      </div>
    </form>
  )
}
