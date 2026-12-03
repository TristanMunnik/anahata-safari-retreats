import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import EnquiryForm from './EnquiryForm.jsx'

describe('EnquiryForm', () => {
  it('shows errors and focuses the first invalid field when submitted empty', async () => {
    const user = userEvent.setup()
    render(<EnquiryForm />)

    await user.click(screen.getByRole('button', { name: /send enquiry/i }))

    const nameInput = screen.getByLabelText(/name/i)
    expect(nameInput).toHaveFocus()
    expect(nameInput).toHaveAttribute('aria-invalid', 'true')
    expect(nameInput).toHaveAccessibleDescription('Please enter your name.')
    expect(screen.getByLabelText(/email/i)).toHaveAccessibleDescription('Please enter your email address.')
    expect(screen.getByLabelText(/message/i)).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByRole('status')).toBeEmptyDOMElement()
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

  it('shows a success message and keeps the typed enquiry for a valid submission', async () => {
    const user = userEvent.setup()
    render(<EnquiryForm />)

    await user.type(screen.getByLabelText(/name/i), 'Jane Doe')
    await user.type(screen.getByLabelText(/email/i), 'jane@example.com')
    await user.type(screen.getByLabelText(/group size/i), '12')
    await user.selectOptions(screen.getByLabelText(/preferred destination/i), 'Kenya')
    await user.type(screen.getByLabelText(/message/i), 'A 7-day yoga retreat.')
    await user.click(screen.getByRole('button', { name: /send enquiry/i }))

    expect(screen.getByRole('status')).toHaveTextContent(/thank you/i)
    expect(screen.getByRole('status')).toHaveTextContent(/aren’t sent yet/i)
    expect(screen.getByLabelText(/message/i)).toHaveValue('A 7-day yoga retreat.')
  })
})
