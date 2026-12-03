const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Returns an object of field errors. An empty object means the enquiry is valid.
// Group size and preferred destination are optional.
export function validateEnquiry(values) {
  const errors = {}
  const name = values.name?.trim() ?? ''
  const email = values.email?.trim() ?? ''
  const message = values.message?.trim() ?? ''

  if (!name) errors.name = 'Please enter your name.'

  if (!email) errors.email = 'Please enter your email address.'
  else if (!EMAIL_PATTERN.test(email)) errors.email = 'Please enter a valid email address, like name@example.com.'

  if (!message) errors.message = 'Please tell us a little about your retreat.'

  return errors
}
