import { validateEnquiry } from './validateEnquiry.js'

const valid = {
  name: 'Jane Doe',
  email: 'jane@example.com',
  groupSize: '12',
  destination: 'kenya',
  message: 'A 7-day yoga retreat in September.',
}

describe('validateEnquiry', () => {
  it('returns no errors for a complete enquiry', () => {
    expect(validateEnquiry(valid)).toEqual({})
  })

  it.each(['name', 'email', 'message'])('requires %s', (field) => {
    const errors = validateEnquiry({ ...valid, [field]: '' })
    expect(errors).toHaveProperty(field)
  })

  it('treats whitespace-only values as empty', () => {
    const errors = validateEnquiry({ ...valid, name: '   ', message: '\n\t' })
    expect(Object.keys(errors)).toEqual(['name', 'message'])
  })

  it.each(['jane', 'jane@', 'jane@example', 'jane @example.com'])('rejects the invalid email "%s"', (email) => {
    expect(validateEnquiry({ ...valid, email })).toHaveProperty('email')
  })

  it('accepts surrounding spaces around a valid email', () => {
    expect(validateEnquiry({ ...valid, email: '  jane@example.com ' })).toEqual({})
  })

  it('does not require group size or destination', () => {
    expect(validateEnquiry({ ...valid, groupSize: '', destination: '' })).toEqual({})
  })
})
