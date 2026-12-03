import { useState } from 'react'
import { contact } from '../data/content.js'
import { HONEYPOT_FIELD, submitEnquiry } from '../utils/submitEnquiry.js'
import { validateEnquiry } from '../utils/validateEnquiry.js'

const emptyValues = { name: '', email: '', groupSize: '', subject: '', message: '' }

// Order in which fields are checked, so focus moves to the first invalid one.
const fieldOrder = ['name', 'email', 'groupSize', 'subject', 'message']

const inputClasses =
  'mt-2 block w-full rounded-sm border bg-linen px-4 py-3 text-bark placeholder:text-stone/60 focus:border-clay focus:outline-none focus:ring-2 focus:ring-clay/30'

const statusMessages = {
  sending: 'Sending your enquiry…',
  sent: 'Thank you! Your enquiry has been sent, and we’ll be in touch soon.',
  error: `Sorry, your enquiry couldn’t be sent. Please try again, or email us at ${contact.email}.`,
}

function FieldError({ id, message }) {
  if (!message) return null
  return (
    <p id={id} className="mt-2 text-sm font-medium text-clay-dark">
      {message}
    </p>
  )
}

export default function EnquiryForm() {
  const [values, setValues] = useState(emptyValues)
  const [errors, setErrors] = useState({})
  // 'idle' | 'sending' | 'sent' | 'error'
  const [status, setStatus] = useState('idle')
  const [botField, setBotField] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    // Clear a field's error as soon as the user starts fixing it.
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }))
    // A new edit makes the last "sent" or "couldn't be sent" message out of date.
    if (status === 'sent' || status === 'error') setStatus('idle')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (status === 'sending') return

    const newErrors = validateEnquiry(values)
    setErrors(newErrors)
    const firstInvalid = fieldOrder.find((field) => newErrors[field])
    if (firstInvalid) {
      setStatus('idle')
      document.getElementById(`enquiry-${firstInvalid}`)?.focus()
      return
    }

    setStatus('sending')
    try {
      await submitEnquiry(values, { botField })
      setValues(emptyValues)
      setStatus('sent')
    } catch {
      // Keep what the visitor typed, so they can try again or copy it into an email.
      setStatus('error')
    }
  }

  // Shared accessibility props for each field.
  const fieldProps = (name) => ({
    id: `enquiry-${name}`,
    name,
    value: values[name],
    onChange: handleChange,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `enquiry-${name}-error` : undefined,
    className: `${inputClasses} ${errors[name] ? 'border-clay-dark' : 'border-bark/15'}`,
  })

  return (
    <form noValidate onSubmit={handleSubmit} className="space-y-6" aria-describedby="enquiry-required-note">
      <p id="enquiry-required-note" className="text-sm text-stone">
        Fields marked with * are required.
      </p>

      {/* Honeypot: hidden from people and screen readers, so only spam bots fill it in. */}
      <div className="hidden" aria-hidden="true">
        <label>
          Don’t fill this out
          <input
            name={HONEYPOT_FIELD}
            tabIndex={-1}
            autoComplete="off"
            value={botField}
            onChange={(event) => setBotField(event.target.value)}
          />
        </label>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="enquiry-name" className="text-sm font-semibold">
            Name *
          </label>
          <input type="text" autoComplete="name" required {...fieldProps('name')} />
          <FieldError id="enquiry-name-error" message={errors.name} />
        </div>

        <div>
          <label htmlFor="enquiry-email" className="text-sm font-semibold">
            Email *
          </label>
          <input type="email" autoComplete="email" required {...fieldProps('email')} />
          <FieldError id="enquiry-email-error" message={errors.email} />
        </div>

        <div>
          <label htmlFor="enquiry-groupSize" className="text-sm font-semibold">
            Group size
          </label>
          <input type="number" inputMode="numeric" {...fieldProps('groupSize')} />
        </div>

        <div>
          <label htmlFor="enquiry-subject" className="text-sm font-semibold">
            Subject
          </label>
          <input type="text" {...fieldProps('subject')} />
        </div>
      </div>

      <div>
        <label htmlFor="enquiry-message" className="text-sm font-semibold">
          Message *
        </label>
        <textarea rows="5" required {...fieldProps('message')} />
        <FieldError id="enquiry-message-error" message={errors.message} />
      </div>

      <button
        type="submit"
        disabled={status === 'sending'}
        className="inline-flex min-h-12 items-center rounded-sm border-2 border-clay px-7 py-3 text-base font-medium text-clay-dark transition-colors hover:bg-clay hover:text-linen disabled:cursor-wait disabled:opacity-60"
      >
        {status === 'sending' ? 'Sending…' : 'Send enquiry'}
      </button>

      {/* Always rendered so screen readers announce the message when it appears. */}
      <p role="status" className={`text-sm font-medium ${status === 'error' ? 'text-clay-dark' : 'text-olive'}`}>
        {status === 'idle' ? '' : statusMessages[status]}
      </p>
    </form>
  )
}
