// Sends the enquiry to Netlify Forms. Netlify reads the form from the hidden copy in index.html at deploy time,
// then accepts POSTs to "/" with the same field names, URL-encoded like a normal HTML form submission.
// Notification emails to the owner are switched on in the Netlify dashboard (Forms → Notifications).
// This only works on a Netlify deploy: the local dev server doesn't accept form POSTs.

// Must match the `name` of the hidden form in index.html.
export const ENQUIRY_FORM_NAME = 'enquiry'

// The fields the form sends, in order. The hidden form in index.html must list the same names (a test checks it).
export const ENQUIRY_FIELDS = ['name', 'email', 'groupSize', 'subject', 'message']

// Honeypot field: hidden from people, so only spam bots fill it in. Netlify drops submissions where it's filled.
export const HONEYPOT_FIELD = 'bot-field'

// Turns { name: 'Jane Doe', ... } into "name=Jane%20Doe&..." (the format an HTML form posts).
export function encodeFormData(data) {
  return Object.entries(data)
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value ?? '')}`)
    .join('&')
}

export async function submitEnquiry(values, { botField = '', fetchImpl = fetch } = {}) {
  const body = { 'form-name': ENQUIRY_FORM_NAME }
  for (const field of ENQUIRY_FIELDS) body[field] = values[field]?.trim() ?? ''
  body[HONEYPOT_FIELD] = botField

  const response = await fetchImpl('/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: encodeFormData(body),
  })
  if (!response.ok) throw new Error(`Enquiry not sent (status ${response.status})`)
}
