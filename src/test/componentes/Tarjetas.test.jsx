import React from "react";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import TarjetaEntrenamiento from "../../components/TarjetaEntrenamiento";

// La tarjeta muestra título, categoría y duración, y enlaza a la ficha del entrenamiento
const entrenamiento = { id: "fuerza-tren-superior", titulo: "Tren superior básico", duracionMinutos: 45, categoria: "fuerza" };

describe("TarjetaEntrenamiento", () => {
  it("muestra título, categoría con su nombre visible y duración", () => {
    render(
      <MemoryRouter>
        <TarjetaEntrenamiento entrenamiento={entrenamiento} />
      </MemoryRouter>
    );

    expect(screen.getByRole("heading", { name: "Tren superior básico" })).toBeInTheDocument();
    expect(screen.getByText("Fuerza")).toBeInTheDocument();
    expect(screen.getByText("Duración: 45 min")).toBeInTheDocument();
  });

  it("enlaza a la ficha del entrenamiento", () => {
    render(
      <MemoryRouter>
        <TarjetaEntrenamiento entrenamiento={entrenamiento} />
      </MemoryRouter>
    );

    expect(screen.getByRole("link")).toHaveAttribute("href", "/entrenamientos/fuerza-tren-superior");
  });

  it("si la categoría no está en el catálogo, muestra el valor tal cual", () => {
    render(
      <MemoryRouter>
        <TarjetaEntrenamiento entrenamiento={{ ...entrenamiento, categoria: "yoga" }} />
      </MemoryRouter>
    );

    expect(screen.getByText("yoga")).toBeInTheDocument();
  });
});
