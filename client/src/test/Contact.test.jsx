import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import { vi } from 'vitest'
import Contact from '../pages/Contact.jsx'
import Home from '../pages/Home.jsx'

function renderContactPage() {
  return render(
    <MemoryRouter initialEntries={['/contact']}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </MemoryRouter>
  )
}

async function fillInForm() {
  await userEvent.type(screen.getByLabelText('First name'), 'Sara')
  await userEvent.type(screen.getByLabelText('Last name'), 'Khan')
  await userEvent.type(screen.getByLabelText('Email address'), 'sara@example.com')
  await userEvent.type(screen.getByLabelText('Message'), 'Hello Nuha!')
}

describe('Contact page', () => {
  afterEach(() => vi.restoreAllMocks())

  test('renders all the form fields', () => {
    renderContactPage()
    expect(screen.getByLabelText('First name')).toBeRequired()
    expect(screen.getByLabelText('Last name')).toBeRequired()
    expect(screen.getByLabelText('Contact number')).toBeInTheDocument()
    expect(screen.getByLabelText('Email address')).toHaveAttribute('type', 'email')
    expect(screen.getByLabelText('Message')).toBeRequired()
  })

  test('sends the form to the API and goes back to Home', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue({ ok: true, json: async () => ({}) })
    renderContactPage()
    await fillInForm()
    await userEvent.click(screen.getByRole('button', { name: 'Send message' }))

    expect(fetchMock).toHaveBeenCalledTimes(1)
    const [url, options] = fetchMock.mock.calls[0]
    expect(url).toBe('/api/contacts')
    expect(options.method).toBe('POST')
    expect(JSON.parse(options.body)).toMatchObject({
      firstname: 'Sara',
      lastname: 'Khan',
      email: 'sara@example.com',
    })
    expect(await screen.findByRole('status')).toHaveTextContent('Thanks, Sara.')
  })

  test('shows an error message if the server fails', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: false,
      status: 500,
      json: async () => ({ error: 'Server error, please try again' }),
    })
    renderContactPage()
    await fillInForm()
    await userEvent.click(screen.getByRole('button', { name: 'Send message' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('Server error, please try again')
  })
})
