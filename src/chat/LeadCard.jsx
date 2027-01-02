import { useEffect, useRef, useState } from 'react'
import { formatPhone, parsePhone } from '../lib/phone.js'
import { needs } from './useChat.js'

// `input` is passed to the text box. A field with an `error` is required.
const cards = {
  link: {
    optional: true,
    fields: [
      {
        name: 'link',
        label: 'Website or Google listing link',
        input: { inputMode: 'url', maxLength: 200, autoComplete: 'url' },
      },
    ],
  },
  manages: {
    optional: true,
    fields: [
      {
        name: 'manages',
        label: 'What you manage, and how',
        input: { placeholder: 'Fees for 3 batches, in a register', maxLength: 300 },
      },
    ],
  },
  contact: {
    privacy: true,
    fields: [
      {
        name: 'name',
        label: 'Your name',
        error: 'Enter your name.',
        input: { maxLength: 80, autoComplete: 'name' },
      },
      {
        name: 'whatsapp',
        label: 'WhatsApp number',
        error: 'Enter a 10-digit Indian number, or start with + and your country code.',
        parse: parsePhone,
        format: formatPhone,
        input: { type: 'tel', maxLength: 24, placeholder: '98xxx xxxxx', autoComplete: 'tel' },
      },
    ],
  },
  business: {
    fields: [
      {
        name: 'business',
        label: 'Business name or type',
        error: 'Enter your business name or type.',
        input: {
          placeholder: 'Gym, clinic, clothing shop',
          maxLength: 120,
          autoComplete: 'organization',
        },
      },
      {
        name: 'city',
        label: 'City',
        error: 'Enter your city.',
        input: { maxLength: 60, autoComplete: 'address-level2' },
      },
    ],
  },
}

// One small step of the details form. `takeFocus` is set when the visitor has
// just finished the step before this one.
export default function LeadCard({ step, details, takeFocus, onSubmit, onCancel }) {
  const ref = useRef(null)

  useEffect(() => {
    if (takeFocus) ref.current.querySelector('input, button').focus()
  }, [takeFocus])

  return (
    <div ref={ref} className="kc-card">
      {step === 'need' ? (
        <div className="kc-replies" role="group" aria-label="What you need">
          {needs.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              className="kc-reply"
              onClick={() => onSubmit({ need: id }, label)}
            >
              {label}
            </button>
          ))}
        </div>
      ) : (
        <StepForm key={step} {...cards[step]} details={details} onSubmit={onSubmit} />
      )}
      <button type="button" className="kc-text-button" onClick={onCancel}>
        Not now
      </button>
    </div>
  )
}

function StepForm({ fields, optional, privacy, details, onSubmit }) {
  const formRef = useRef(null)
  const [errors, setErrors] = useState({})

  function handleSubmit(event) {
    event.preventDefault()
    const data = new FormData(event.target)
    const values = {}
    const found = {}
    for (const { name, error, parse = (text) => text } of fields) {
      values[name] = parse(data.get(name).trim())
      if (!values[name] && error) found[name] = error
    }
    setErrors(found)
    const firstWrong = fields.find(({ name }) => found[name])
    if (firstWrong) {
      formRef.current.elements[firstWrong.name].focus()
      return
    }
    const summary = fields
      .map(({ name, format = (text) => text }) => format(values[name] ?? ''))
      .filter(Boolean)
      .join(', ')
    if (privacy) values.website = data.get('website')
    onSubmit(values, summary || 'Skip')
  }

  return (
    <form ref={formRef} noValidate onSubmit={handleSubmit}>
      {fields.map(({ name, label, error, format = (text) => text, input }) => (
        <div key={name} className="kc-field">
          <label htmlFor={`kc-${name}`}>{label}</label>
          <input
            id={`kc-${name}`}
            name={name}
            type="text"
            defaultValue={format(details[name] ?? '')}
            aria-required={Boolean(error)}
            aria-invalid={Boolean(errors[name])}
            aria-describedby={errors[name] ? `kc-${name}-error` : undefined}
            {...input}
          />
          {errors[name] && (
            <p id={`kc-${name}-error`} role="alert" className="kc-error">
              {errors[name]}
            </p>
          )}
        </div>
      ))}
      {privacy && (
        <>
          {/* Honeypot: people never see this field, but bots fill it in. */}
          <div className="kc-hidden" aria-hidden="true">
            <label>
              Leave this empty
              <input type="text" name="website" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          <p className="kc-small">
            We&apos;ll only use your details to contact you about this. <a href="/privacy">Privacy</a>
          </p>
        </>
      )}
      <div className="kc-card-buttons">
        <button type="submit" className="kc-button">
          Next
        </button>
        {optional && (
          <button type="button" className="kc-text-button" onClick={() => onSubmit({}, 'Skip')}>
            Skip
          </button>
        )}
      </div>
    </form>
  )
}
