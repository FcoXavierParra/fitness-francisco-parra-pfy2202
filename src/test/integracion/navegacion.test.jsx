import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { ApolloProvider } from "@apollo/client/react";
import AppRoutes from "../../routes/AppRoutes";
import { clienteGraphQL } from "../../api/graphql/apolloClient";

// Recorridos completos dentro de la aplicación (listado, filtro y ficha), con REST y GraphQL simulados
const renderizar = (ruta) =>
  render(
    <ApolloProvider client={clienteGraphQL}>
      <MemoryRouter initialEntries={[ruta]}>
        <AppRoutes />
      </MemoryRouter>
    </ApolloProvider>
  );

describe("navegación de la aplicación", () => {
  it("lista los entrenamientos y el filtro por categoría muestra solo los de fuerza", async () => {
    const user = userEvent.setup();
    renderizar("/");

    expect(await screen.findByRole("heading", { name: "Intervalos de cardio" })).toBeInTheDocument();
    expect(screen.getByText("Mostrando 5 de 5 entrenamientos")).toBeInTheDocument();

    await user.selectOptions(screen.getByLabelText("Filtrar por categoría"), "fuerza");

    expect(screen.getByRole("heading", { name: "Tren superior básico" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Intervalos de cardio" })).not.toBeInTheDocument();
    expect(screen.getByText("Mostrando 2 de 5 entrenamientos")).toBeInTheDocument();
  });

  it("el filtro se lee desde la URL al entrar directamente", async () => {
    renderizar("/?categoria=flexibilidad");

    expect(await screen.findByRole("heading", { name: "Movilidad matutina" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Tren superior básico" })).not.toBeInTheDocument();
    expect(screen.getByLabelText("Filtrar por categoría")).toHaveValue("flexibilidad");
  });

  it("abre un entrenamiento desde el listado y muestra sus ejercicios y calorías", async () => {
    const user = userEvent.setup();
    renderizar("/");

    await user.click(await screen.findByRole("link", { name: /Tren superior básico/ }));

    expect(await screen.findByRole("heading", { level: 2, name: "Tren superior básico" })).toBeInTheDocument();
    expect(await screen.findByText("Press de banca")).toBeInTheDocument();
    expect(screen.getByText("280 kcal")).toBeInTheDocument();
    expect(screen.getByText("4 × 8 repeticiones")).toBeInTheDocument();
  });

  it("un entrenamiento inexistente muestra el mensaje y un enlace para volver al listado", async () => {
    renderizar("/entrenamientos/no-existe");

    expect(await screen.findByText(/No existe un entrenamiento con el código "no-existe"/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Ver todos los entrenamientos" })).toHaveAttribute("href", "/");
  });
});
