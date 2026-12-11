import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import NavBar from '../components/NavBar.jsx'
import { AuthProvider } from '../context/AuthContext.jsx'

function renderNavBar(startPage = '/') {
  return render(
    <MemoryRouter initialEntries={[startPage]}>
      <AuthProvider>
        <NavBar />
      </AuthProvider>
    </MemoryRouter>
  )
}

describe('NavBar component', () => {
  test('shows the brand name and all six page links', () => {
    renderNavBar()
    expect(screen.getByText('Nuha')).toBeInTheDocument()

    const links = ['Home', 'About Me', 'Projects', 'Education', 'Services', 'Contact Me']
    links.forEach((label) => {
      expect(screen.getByRole('link', { name: label })).toBeInTheDocument()
    })
  })

  test('each link points to the right page', () => {
    renderNavBar()
    expect(screen.getByRole('link', { name: 'Projects' })).toHaveAttribute('href', '/projects')
    expect(screen.getByRole('link', { name: 'Contact Me' })).toHaveAttribute('href', '/contact')
  })

  test('highlights the link for the current page', () => {
    renderNavBar('/education')
    expect(screen.getByRole('link', { name: 'Education' })).toHaveClass('active')
    expect(screen.getByRole('link', { name: 'Home' })).not.toHaveClass('active')
  })

  test('shows Sign in and Sign up when nobody is signed in', () => {
    renderNavBar()
    expect(screen.getByRole('link', { name: 'Sign in' })).toHaveAttribute('href', '/signin')
    expect(screen.getByRole('link', { name: 'Sign up' })).toHaveAttribute('href', '/signup')
    expect(screen.queryByRole('link', { name: 'Messages' })).not.toBeInTheDocument()
  })

  test('mobile menu button opens and closes the menu', async () => {
    renderNavBar()
    const button = screen.getByRole('button', { name: 'Menu' })
    expect(button).toHaveAttribute('aria-expanded', 'false')

    await userEvent.click(button)
    expect(screen.getByRole('button', { name: 'Close' })).toHaveAttribute('aria-expanded', 'true')
    expect(document.getElementById('nav-links')).toHaveClass('open')

    await userEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(document.getElementById('nav-links')).not.toHaveClass('open')
  })
})
