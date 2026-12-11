describe('Portfolio app - end to end', () => {
  it('loads the home page', () => {
    cy.visit('/')
    cy.contains('h1', "Hi, I'm Nuha.")
    cy.contains('h2', 'My mission')
    cy.screenshot('01-home-page')
  })

  it('navigates to every page using the navigation bar', () => {
    const pages = [
      { link: 'About Me', url: '/about', heading: 'About me' },
      { link: 'Projects', url: '/projects', heading: 'Projects' },
      { link: 'Education', url: '/education', heading: 'Education' },
      { link: 'Services', url: '/services', heading: 'Services' },
      { link: 'Contact Me', url: '/contact', heading: 'Contact me' },
      { link: 'Home', url: '/', heading: "Hi, I'm Nuha." },
    ]

    cy.visit('/')
    pages.forEach((page) => {
      cy.get('nav').contains('a', page.link).click()
      cy.location('pathname').should('eq', page.url)
      cy.contains('h1', page.heading)
      cy.get('nav').contains('a', page.link).should('have.class', 'active')
    })
  })

  it('loads projects from the database through the API', () => {
    cy.intercept('GET', '/api/projects').as('getProjects')
    cy.visit('/projects')
    cy.wait('@getProjects').its('response.statusCode').should('eq', 200)
    cy.contains('h1', 'Projects')
    // shows the saved projects, or the empty message if none are added yet
    cy.get('.record-card, p:contains("No projects have been added yet.")').should('exist')
    cy.screenshot('02-projects-page')
  })

  it('shows the sign in page and blocks the admin page when signed out', () => {
    cy.visit('/messages')
    cy.location('pathname').should('eq', '/signin')
    cy.contains('h1', 'Sign in')
  })

  it('opens a page directly by its URL (refresh works after deployment)', () => {
    cy.visit('/education')
    cy.contains('h1', 'Education')
  })

  it('sends the contact form and saves it to the database', () => {
    cy.intercept('POST', '/api/contacts').as('saveContact')

    cy.visit('/contact')
    cy.get('input[name="firstName"]').type('Cypress')
    cy.get('input[name="lastName"]').type('Tester')
    cy.get('input[name="contactNumber"]').type('4165551234')
    cy.get('input[name="email"]').type('cypress.tester@example.com')
    cy.get('textarea[name="message"]').type('This message was sent by an automated Cypress test.')
    cy.screenshot('03-contact-form-filled')
    cy.contains('button', 'Send message').click()

    // the API answers 201 Created when MongoDB saves the message
    cy.wait('@saveContact').its('response.statusCode').should('eq', 201)
    cy.location('pathname').should('eq', '/')
    cy.contains('[role="status"]', 'Thanks, Cypress.')
    cy.screenshot('04-contact-form-sent')
  })

  it('works on a phone-sized screen with the menu button', () => {
    cy.viewport('iphone-x')
    cy.visit('/')
    cy.contains('button', 'Menu').click()
    cy.get('#nav-links').should('have.class', 'open')
    cy.get('#nav-links').contains('a', 'Services').click()
    cy.contains('h1', 'Services')
    cy.screenshot('05-mobile-menu')
  })
})
