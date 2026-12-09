import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { http, HttpResponse } from "msw";
import { MemoryRouter } from "react-router";
import { ApolloProvider } from "@apollo/client/react";
import { servidor } from "../setup";
import AppRoutes from "../../routes/AppRoutes";
import { clienteGraphQL } from "../../api/graphql/apolloClient";
import { cambiarEscenario } from "../../mocks/simulacion";

// Recuperación tras fallas: el visitante ve el error, pulsa "Reintentar" y la página se completa
const renderizar = (ruta) =>
  render(
    <ApolloProvider client={clienteGraphQL}>
      <MemoryRouter initialEntries={[ruta]}>
        <AppRoutes />
      </MemoryRouter>
    </ApolloProvider>
  );

describe("recuperación tras fallas", () => {
  it("un solo 'Reintentar' en la ficha recupera también los ejercicios y las calorías", async () => {
    const user = userEvent.setup();
    cambiarEscenario("error500");
    renderizar("/entrenamientos/fuerza-tren-superior");

    expect(await screen.findByText("El servidor no está disponible")).toBeInTheDocument();

    cambiarEscenario("normal");
    await user.click(screen.getAllByRole("button", { name: "Reintentar" })[0]);

    expect(await screen.findByText("Press de banca")).toBeInTheDocument();
    expect(screen.getByText("280 kcal")).toBeInTheDocument();
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("sin entrenamientos y sin filtro muestra el mensaje general, sin botón de 'Ver todos'", async () => {
    servidor.use(http.get("/api/entrenamientos", () => HttpResponse.json([])));
    renderizar("/");

    expect(await screen.findByText("No hay entrenamientos disponibles.")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Ver todos los entrenamientos" })).not.toBeInTheDocument();
  });

  it("sin entrenamientos en la categoría elegida nombra la categoría y permite ver todos", async () => {
    const user = userEvent.setup();
    servidor.use(http.get("/api/entrenamientos", () => HttpResponse.json([])));
    renderizar("/?categoria=cardio");

    expect(await screen.findByText("No hay entrenamientos de cardio.")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Ver todos los entrenamientos" }));

    expect(screen.getByLabelText("Filtrar por categoría")).toHaveValue("");
    expect(screen.getByText("No hay entrenamientos disponibles.")).toBeInTheDocument();
  });
});
