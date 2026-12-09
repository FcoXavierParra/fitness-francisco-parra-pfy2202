import React from "react";
import { Link } from "react-router";
import { categorias } from "../mocks/datos";
import { formatoDuracion } from "../utils/formato";

// Entrenamiento dentro del listado: título, duración y categoría (datos de REST)
function TarjetaEntrenamiento({ entrenamiento }) {
  return (
    <Link
      to={`/entrenamientos/${entrenamiento.id}`}
      className="tarjeta flex flex-col gap-2 transition-shadow hover:shadow-md focus:outline-none focus:ring-2 focus:ring-marca"
    >
      <p className="text-xs font-semibold uppercase tracking-wide text-marca">
        {categorias[entrenamiento.categoria] ?? entrenamiento.categoria}
      </p>
      <h3 className="text-lg font-semibold text-gray-900">{entrenamiento.titulo}</h3>
      <p className="mt-auto pt-2 text-sm text-gray-600">Duración: {formatoDuracion(entrenamiento.duracionMinutos)}</p>
    </Link>
  );
}

export default TarjetaEntrenamiento;
