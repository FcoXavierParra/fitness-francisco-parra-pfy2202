// E2E 5: con una red lenta, la interfaz muestra que está cargando y luego presenta el listado completo.

describe("Carga lenta del listado", () => {
  it("muestra el estado de carga mientras llega la respuesta y luego el listado", () => {
    cy.visitarConEscenario("/", "lento");

    cy.contains("Cargando entrenamientos...").should("be.visible");
    cy.contains("h3", "Tren superior básico", { timeout: 10000 }).should("be.visible");
    cy.contains("Mostrando 5 de 5 entrenamientos").should("be.visible");
    cy.screenshot("05-listado-tras-carga-lenta");
  });
});
