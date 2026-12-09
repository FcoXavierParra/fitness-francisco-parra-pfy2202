// E2E 2: el visitante abre un entrenamiento desde el listado y ve sus ejercicios y las calorías (REST + GraphQL).

describe("Detalle de un entrenamiento con ejercicios y calorías", () => {
  it("abre Tren superior básico desde el listado y muestra ejercicios y calorías", () => {
    cy.visitarConEscenario("/", "normal");

    cy.contains("h3", "Tren superior básico").click();

    cy.location("pathname").should("eq", "/entrenamientos/fuerza-tren-superior");
    cy.contains("h2", "Tren superior básico").should("be.visible");
    cy.contains("Duración: 45 min").should("be.visible");

    cy.get("section[aria-labelledby='titulo-ejercicios']").within(() => {
      cy.contains("Press de banca").should("be.visible");
      cy.contains("4 × 8 repeticiones").should("be.visible");
    });
    cy.get("section[aria-labelledby='titulo-calorias']").should("contain", "280 kcal");
    cy.screenshot("02-detalle-tren-superior");
  });
});
