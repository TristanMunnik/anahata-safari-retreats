import { useState } from 'react'
import { Send } from 'lucide-react'
import { destinations } from '../data/content.js'
import { validateEnquiry } from '../utils/validateEnquiry.js'

const emptyValues = { name: '', email: '', groupSize: '', destination: '', message: '' }

// Order in which fields are checked, so focus moves to the first invalid one.
const fieldOrder = ['name', 'email', 'groupSize', 'destination', 'message']

const inputClasses =
  'mt-2 block w-full rounded-xl border bg-linen px-4 py-3 text-bark placeholder:text-stone/60 focus:border-clay focus:outline-none focus:ring-2 focus:ring-clay/30'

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
  const [status, setStatus] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    // Clear a field's error as soon as the user starts fixing it.
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const newErrors = validateEnquiry(values)
    setErrors(newErrors)

    const firstInvalid = fieldOrder.find((field) => newErrors[field])
    if (firstInvalid) {
      setStatus('')
      document.getElementById(`enquiry-${firstInvalid}`)?.focus()
      return
    }

    // TODO: send the enquiry to a form service (e.g. Formspree) once one is chosen.
    // Until then, keep what the user typed so they can copy it into an email.
    setStatus('Thank you! Concept preview: enquiries aren’t sent yet, so please book a discovery call or email us.')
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
          <label htmlFor="enquiry-destination" className="text-sm font-semibold">
            Preferred destination
          </label>
          <select {...fieldProps('destination')}>
            <option value="">Not sure yet</option>
            {destinations.map((destination) => (
              <option key={destination.id} value={destination.id}>
                {destination.name}
              </option>
            ))}
          </select>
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
        className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-clay px-6 py-3 text-sm font-semibold text-clay-dark transition-colors hover:bg-clay hover:text-linen"
      >
        <Send className="size-4" aria-hidden="true" />
        Send enquiry
      </button>

      {/* Always rendered so screen readers announce the message when it appears. */}
      <p role="status" className="text-sm font-medium text-olive">
        {status}
      </p>
    </form>
  )
}
