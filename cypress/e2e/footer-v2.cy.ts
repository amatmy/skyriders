describe('Footer v2 layout (Cypress)', () => {
  it('renders 2-tier footer with Locations, Company, Contact, and grouped Tours', () => {
    cy.visit('/')
    cy.get('footer[data-version="v2"]').should('exist')
    cy.get('footer [data-footer-tier="top"]').should('exist')
    cy.get('footer [data-footer-tier="tours"]').should('exist')
    cy.get('footer [data-footer-tier="top"] a[href^="/locations/"]').its('length').should('be.gte', 2)
    cy.get('footer [data-footer-tier="tours"] a[href^="/tours/"]').its('length').should('be.gte', 6)
  })
})
