import React, { useEffect } from "react";
import { Link, useParams } from "react-router";
import { useQuery } from "@apollo/client/react";
import { consultasEntrenamientos } from "../api/rest/entrenamientos";
import { DETALLE_ENTRENAMIENTO } from "../api/graphql/consultas";
import { traducirErrorGraphQL } from "../api/graphql/errores";
import { useConsulta } from "../hooks/useConsulta";
import { categorias } from "../mocks/datos";
import { formatoCalorias, formatoDuracion, formatoSeries } from "../utils/formato";
import EstadoCarga from "../components/EstadoCarga";
import MensajeError, { AvisoDatosGuardados, IndicadorActualizando } from "../components/MensajeError";
import Boton from "../components/ui/Boton";

// Ficha de un entrenamiento. Los datos generales vienen por REST;
// ejercicios y calorías vienen por GraphQL con una sola consulta (DetalleEntrenamiento).
function Entrenamiento() {
  const { id } = useParams();
  const ficha = useConsulta(consultasEntrenamientos.detalle(id));
  const noExiste = ficha.error?.tipo === "no-encontrado";

  const { data, previousData, loading, error: errorGraphQL, refetch } = useQuery(DETALLE_ENTRENAMIENTO, {
    variables: { id },
    skip: noExiste,
  });
  const detalle = (data ?? previousData)?.entrenamiento;

  // El título de la pestaña muestra el entrenamiento cargado; al salir de la página se restaura el anterior
  useEffect(() => {
    if (!ficha.datos) return undefined;
    const anterior = document.title;
    document.title = `${ficha.datos.titulo} · Mi plan de entrenamiento`;
    return () => {
      document.title = anterior;
    };
  }, [ficha.datos]);

  // Reintentar desde la ficha vuelve a pedir los datos generales y también ejercicios y calorías,
  // así un solo botón recupera toda la página
  const reintentarTodo = () => {
    ficha.reintentar();
    refetch();
  };

  if (ficha.cargando) return <EstadoCarga texto="Cargando entrenamiento..." intento={ficha.intento} />;

  // Sin datos generales no hay nada que mostrar: se explica la falla (entrenamiento inexistente, servidor, red)
  if (!ficha.datos) {
    return (
      <MensajeError error={ficha.error} onReintentar={reintentarTodo}>
        <Boton variante="secundario" to="/">
          Ver todos los entrenamientos
        </Boton>
      </MensajeError>
    );
  }

  const entrenamiento = ficha.datos;

  return (
    <article>
      <Link to="/" className="mb-4 inline-block text-sm text-marca underline">
        ← Todos los entrenamientos
      </Link>

      {ficha.error && <AvisoDatosGuardados error={ficha.error} onReintentar={reintentarTodo} />}

      <header className="tarjeta mb-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-marca">
          {categorias[entrenamiento.categoria] ?? entrenamiento.categoria}
        </p>
        <h2 className="titulo-pagina mb-2">{entrenamiento.titulo}</h2>
        <p className="text-gray-600">Duración: {formatoDuracion(entrenamiento.duracionMinutos)}</p>
      </header>

      {loading && !detalle && <EstadoCarga texto="Cargando ejercicios..." />}

      {errorGraphQL && !detalle && (
        <MensajeError error={traducirErrorGraphQL(errorGraphQL)} onReintentar={() => refetch()} />
      )}

      {detalle && (
        <>
          {loading && (
            <div className="mb-3 flex h-5 justify-end">
              <IndicadorActualizando />
            </div>
          )}

          <section aria-labelledby="titulo-calorias" className="tarjeta mb-6">
            <h3 id="titulo-calorias" className="mb-1 text-sm font-semibold text-gray-700">
              Calorías quemadas estimadas
            </h3>
            <p className="text-2xl font-bold text-marca">{formatoCalorias(detalle.caloriasQuemadas)}</p>
          </section>

          <section aria-labelledby="titulo-ejercicios">
            <h3 id="titulo-ejercicios" className="mb-3 text-lg font-semibold text-gray-900">
              Ejercicios ({detalle.ejercicios.length})
            </h3>
            <ol className="grid gap-3">
              {detalle.ejercicios.map((ejercicio) => (
                <li key={ejercicio.nombre} className="tarjeta flex flex-wrap items-center justify-between gap-2">
                  <span className="font-medium text-gray-900">{ejercicio.nombre}</span>
                  <span className="text-sm text-gray-600">{formatoSeries(ejercicio)}</span>
                </li>
              ))}
            </ol>
          </section>
        </>
      )}
    </article>
  );
}

export default Entrenamiento;
