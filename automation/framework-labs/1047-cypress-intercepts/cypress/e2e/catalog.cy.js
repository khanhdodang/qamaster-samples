describe('catalog network contract', () => {
  it('renders the stubbed successful catalog', () => {
    cy.intercept('GET', '/api/catalog', {statusCode: 200, body: {title:'Demo catalog'}})
      .as('catalog');
    cy.visit('/');
    cy.contains('button', 'Load').click();
    cy.wait('@catalog').its('response.statusCode').should('eq', 200);
    cy.get('[role=status]').should('have.text', 'Demo catalog');
  });

  it('renders an unavailable state on HTTP 503', () => {
    cy.intercept('GET', '/api/catalog', {statusCode:503, body:{error:'unavailable'}})
      .as('catalog');
    cy.visit('/');
    cy.contains('button', 'Load').click();
    cy.wait('@catalog').its('response.statusCode').should('eq',503);
    cy.get('[role=status]').should('have.text','Unavailable');
  });
});
