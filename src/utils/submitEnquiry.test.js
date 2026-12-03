import { readFileSync } from 'node:fs'
import { ENQUIRY_FIELDS, ENQUIRY_FORM_NAME, HONEYPOT_FIELD, encodeFormData, submitEnquiry } from './submitEnquiry.js'

const values = {
  name: '  Jane Doe ',
  email: 'jane@example.com',
  groupSize: '12',
  subject: 'Yoga retreat in Kenya',
  message: 'A 7-day retreat & safari.',
}

describe('encodeFormData', () => {
  it('URL-encodes keys and values like an HTML form', () => {
    expect(encodeFormData({ name: 'Jane Doe', note: 'a&b=c' })).toBe('name=Jane%20Doe&note=a%26b%3Dc')
  })

  it('sends empty strings for missing values', () => {
    expect(encodeFormData({ groupSize: undefined })).toBe('groupSize=')
  })
})

describe('submitEnquiry', () => {
  it('posts the form name, every field (trimmed) and the empty honeypot to /', async () => {
    const fetchImpl = vi.fn().mockResolvedValue({ ok: true })
    await submitEnquiry(values, { fetchImpl })

    const [url, options] = fetchImpl.mock.calls[0]
    expect(url).toBe('/')
    expect(options.method).toBe('POST')
    expect(options.headers['Content-Type']).toBe('application/x-www-form-urlencoded')
    const sent = Object.fromEntries(new URLSearchParams(options.body))
    expect(sent).toEqual({
      'form-name': 'enquiry',
      name: 'Jane Doe',
      email: 'jane@example.com',
      groupSize: '12',
      subject: 'Yoga retreat in Kenya',
      message: 'A 7-day retreat & safari.',
      'bot-field': '',
    })
  })

  it('throws when Netlify rejects the submission, so the form can show an error', async () => {
    const fetchImpl = vi.fn().mockResolvedValue({ ok: false, status: 404 })
    await expect(submitEnquiry(values, { fetchImpl })).rejects.toThrow('status 404')
  })
})

describe('the hidden Netlify form in index.html', () => {
  // Netlify only knows about fields it finds in this static copy, so it must match what the React form sends.
  const html = readFileSync('index.html', 'utf8')
  const form = html.match(new RegExp(`<form[^>]*name="${ENQUIRY_FORM_NAME}"[\\s\\S]*?</form>`))?.[0]

  it('exists, is marked for Netlify, and has the honeypot set up', () => {
    expect(form).toBeTruthy()
    expect(form).toContain('data-netlify="true"')
    expect(form).toContain(`netlify-honeypot="${HONEYPOT_FIELD}"`)
  })

  it('lists exactly the fields the React form sends', () => {
    const names = [...form.matchAll(/name="([^"]+)"/g)].map((m) => m[1]).filter((n) => n !== ENQUIRY_FORM_NAME)
    expect(names.sort()).toEqual([...ENQUIRY_FIELDS, HONEYPOT_FIELD].sort())
  })
})
