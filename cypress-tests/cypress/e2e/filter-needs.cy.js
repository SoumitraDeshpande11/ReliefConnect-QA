describe('Relief needs page', () => {
  it('filters relief needs by type', () => {
    cy.visit('/login')
    cy.get('input[type="email"]').type('rajesh@example.com')
    cy.get('input[type="password"]').type('volunteer123')
    cy.contains('button', 'Login').click()
    cy.contains('h1', 'Volunteer Dashboard').should('be.visible')

    cy.contains('a', 'All Needs').click()
    cy.contains('h1', 'All Relief Needs').should('be.visible')
    cy.get('.grid > .card').should('have.length', 5)
    cy.screenshot('1-all-needs')

    cy.get('select').first().select('Food')
    cy.get('.grid > .card').should('have.length', 1)
    cy.get('.grid > .card').should('contain', 'Type: food')
    cy.screenshot('2-food-only')

    cy.get('select').first().select('Clothing')
    cy.contains('No needs found matching your filters').should('be.visible')
    cy.screenshot('3-no-match')

    cy.get('select').first().select('All Types')
    cy.get('.grid > .card').should('have.length', 5)
  })
})
