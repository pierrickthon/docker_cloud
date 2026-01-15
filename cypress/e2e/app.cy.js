describe('Tests E2E pour l\'application', () => {
  it('devrait vérifier que l\'application est disponible', () => {
    cy.request('GET', 'http://localhost:3000/health')
      .should((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.deep.equal({
          status: 'ok',
          message: 'Application fonctionnelle !'
        });
      });
  });

  it('devrait tester l\'endpoint racine (/)', () => {
    cy.request('GET', 'http://localhost:3000/')
      .should((response) => {
        // MODIFICATION ICI : On attend un succès (200) et non plus une erreur (404)
        expect(response.status).to.eq(200); 
        expect(response.body.message).to.eq("Bienvenue sur l'API !");
      });
  });
});