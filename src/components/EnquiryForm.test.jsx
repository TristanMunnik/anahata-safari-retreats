import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import EnquiryForm from './EnquiryForm.jsx'

// The form posts to Netlify with fetch. Tests swap in a fake fetch, so nothing is really sent.
afterEach(() => {
  vi.unstubAllGlobals()
})

async function fillValidEnquiry(user) {
  await user.type(screen.getByLabelText(/name/i), 'Jane Doe')
  await user.type(screen.getByLabelText(/email/i), 'jane@example.com')
  await user.type(screen.getByLabelText(/group size/i), '12')
  await user.type(screen.getByLabelText(/subject/i), 'Kenya retreat')
  await user.type(screen.getByLabelText(/message/i), 'A 7-day yoga retreat.')
}

describe('EnquiryForm', () => {
  it('has a subject field instead of a preferred destination', () => {
    render(<EnquiryForm />)
    expect(screen.getByLabelText(/subject/i)).toBeInTheDocument()
    expect(screen.queryByLabelText(/preferred destination/i)).toBeNull()
  })

  it('shows errors and focuses the first invalid field when submitted empty', async () => {
    const user = userEvent.setup()
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)
    render(<EnquiryForm />)

    await user.click(screen.getByRole('button', { name: /send enquiry/i }))

    const nameInput = screen.getByLabelText(/name/i)
    expect(nameInput).toHaveFocus()
    expect(nameInput).toHaveAttribute('aria-invalid', 'true')
    expect(nameInput).toHaveAccessibleDescription('Please enter your name.')
    expect(screen.getByLabelText(/email/i)).toHaveAccessibleDescription('Please enter your email address.')
    expect(screen.getByLabelText(/message/i)).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByRole('status')).toBeEmptyDOMElement()
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('focuses the email field when only the email is invalid', async () => {
    const user = userEvent.setup()
    render(<EnquiryForm />)

    await user.type(screen.getByLabelText(/name/i), 'Jane Doe')
    await user.type(screen.getByLabelText(/email/i), 'not-an-email')
    await user.type(screen.getByLabelText(/message/i), 'Hello')
    await user.click(screen.getByRole('button', { name: /send enquiry/i }))

    expect(screen.getByLabelText(/email/i)).toHaveFocus()
    expect(screen.getByLabelText(/email/i)).toHaveAccessibleDescription(/valid email/i)
    expect(screen.getByLabelText(/name/i)).not.toHaveAttribute('aria-invalid')
  })

  it('clears a field error once the user edits that field', async () => {
    const user = userEvent.setup()
    render(<EnquiryForm />)

    await user.click(screen.getByRole('button', { name: /send enquiry/i }))
    await user.type(screen.getByLabelText(/name/i), 'J')

    expect(screen.getByLabelText(/name/i)).not.toHaveAttribute('aria-invalid')
  })

  it('sends a valid enquiry, thanks the visitor and clears the form', async () => {
    const user = userEvent.setup()
    const fetchMock = vi.fn().mockResolvedValue({ ok: true })
    vi.stubGlobal('fetch', fetchMock)
    render(<EnquiryForm />)

    await fillValidEnquiry(user)
    await user.click(screen.getByRole('button', { name: /send enquiry/i }))

    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent(/thank you/i))
    expect(fetchMock).toHaveBeenCalledTimes(1)
    const sent = Object.fromEntries(new URLSearchParams(fetchMock.mock.calls[0][1].body))
    expect(sent).toMatchObject({ 'form-name': 'enquiry', name: 'Jane Doe', subject: 'Kenya retreat' })
    expect(screen.getByLabelText(/message/i)).toHaveValue('')

    // Starting a new enquiry clears the old "sent" message, so it can't be mistaken for the new one.
    await user.type(screen.getByLabelText(/name/i), 'J')
    expect(screen.getByRole('status')).toBeEmptyDOMElement()
  })

  it('keeps the typed enquiry and offers the email address if sending fails', async () => {
    const user = userEvent.setup()
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 500 }))
    render(<EnquiryForm />)

    await fillValidEnquiry(user)
    await user.click(screen.getByRole('button', { name: /send enquiry/i }))

    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent(/couldn’t be sent/i))
    expect(screen.getByRole('status')).toHaveTextContent('bliss@anahatasafariretreats.com')
    expect(screen.getByLabelText(/message/i)).toHaveValue('A 7-day yoga retreat.')
  })

  it('disables the button while sending, so the enquiry is not sent twice', async () => {
    const user = userEvent.setup()
    let finish
    vi.stubGlobal('fetch', vi.fn(() => new Promise((resolve) => (finish = resolve))))
    render(<EnquiryForm />)

    await fillValidEnquiry(user)
    await user.click(screen.getByRole('button', { name: /send enquiry/i }))

    expect(screen.getByRole('button', { name: /sending/i })).toBeDisabled()
    finish({ ok: true })
    await waitFor(() => expect(screen.getByRole('button', { name: /send enquiry/i })).toBeEnabled())
  })
})
