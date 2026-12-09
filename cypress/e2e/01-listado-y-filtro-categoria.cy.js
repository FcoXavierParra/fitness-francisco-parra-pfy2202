// E2E 1: el visitante revisa el listado de entrenamientos y filtra por categoría "fuerza".

describe("Listado de entrenamientos y filtro por categoría", () => {
  it("muestra los entrenamientos y filtra por fuerza desde el selector", () => {
    cy.visitarConEscenario("/", "normal");

    cy.contains("h2", "Mis entrenamientos").should("be.visible");
    cy.contains("h3", "Intervalos de cardio").should("be.visible");
    cy.contains("h3", "Tren superior básico").should("be.visible");

    cy.get("#filtro-categoria").select("fuerza");

    cy.location("search").should("eq", "?categoria=fuerza");
    cy.contains("h3", "Tren superior básico").should("be.visible");
    cy.contains("h3", "Intervalos de cardio").should("not.exist");
    cy.contains("Mostrando 2 de 5 entrenamientos").should("be.visible");
    cy.screenshot("01-listado-filtrado-fuerza");
  });
});
