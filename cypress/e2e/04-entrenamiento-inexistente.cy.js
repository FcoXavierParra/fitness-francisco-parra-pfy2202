// E2E 4: el visitante entra a un entrenamiento que no existe, ve el mensaje y vuelve al listado.

describe("Entrenamiento inexistente", () => {
  it("explica que no existe y permite volver a todos los entrenamientos", () => {
    cy.visitarConEscenario("/entrenamientos/no-existe", "normal");

    cy.contains("No existe un entrenamiento con el código").should("be.visible");
    cy.screenshot("04a-entrenamiento-inexistente");

    cy.contains("a", "Ver todos los entrenamientos").click();

    cy.location("pathname").should("eq", "/");
    cy.contains("h2", "Mis entrenamientos").should("be.visible");
    cy.contains("h3", "Tren superior básico").should("be.visible");
  });
});
