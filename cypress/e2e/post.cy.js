describe('Forum Posts UI', () => {

  it('Open page', () => {
    cy.visit('http://localhost:3000');
    // cy.pause()
  });

  it('Create post', () => {
    cy.visit('http://localhost:3000')
    cy.get('#title').type('Exam');
    cy.get('#content').type('When is exam?');
    cy.get('#create').click();
  });

  it('Check list', () => {
    cy.visit('http://localhost:3000')
    cy.get('#posts')
// .should('exist');
  });

  it('Delete post', () => {
  cy.visit('http://localhost:3000')

  cy.get('#title').type('Test')
  cy.get('#content').type('Test content')
  cy.get('#create').click()

  cy.get('#posts li').should('have.length.greaterThan', 0)

  cy.get('.delete').first().click()
})

});