import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Home from '../pages/Home.jsx'

describe('Home page', () => {
  test('shows the greeting and mission statement', () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    )
    expect(screen.getByRole('heading', { level: 1, name: "Hi, I'm Nuha." })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'My mission' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'See my projects' })).toHaveAttribute('href', '/projects')
  })

  test('shows a thank-you message after the contact form is sent', () => {
    render(
      <MemoryRouter initialEntries={[{ pathname: '/', state: { submittedName: 'Sara' } }]}>
        <Home />
      </MemoryRouter>
    )
    expect(screen.getByRole('status')).toHaveTextContent('Thanks, Sara.')
  })
})
