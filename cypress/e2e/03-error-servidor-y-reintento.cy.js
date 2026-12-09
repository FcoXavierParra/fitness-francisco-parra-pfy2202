// E2E 3: el servidor falla, la interfaz avisa al visitante y, cuando vuelve a responder, se recupera con "Reintentar".

describe("Recuperación ante un error del servidor", () => {
  it("muestra el aviso de error en la ficha y la recupera con un solo Reintentar", () => {
    cy.visitarConEscenario("/entrenamientos/fuerza-tren-superior", "error500");

    cy.get("[role='alert']").should("contain", "El servidor no está disponible");
    cy.screenshot("03a-error-servidor");

    // El visitante restablece el servidor desde el panel de pruebas y vuelve a intentarlo
    cy.elegirEscenario("normal");
    cy.contains("button", "Reintentar").click();

    cy.contains("h2", "Tren superior básico").should("be.visible");
    cy.contains("Press de banca").should("be.visible");
    cy.contains("280 kcal").should("be.visible");
    cy.get("[role='alert']").should("not.exist");
    cy.screenshot("03b-recuperado-tras-reintentar");
  });
});
