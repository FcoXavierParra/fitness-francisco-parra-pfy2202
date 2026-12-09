import React from "react";
import { useSearchParams } from "react-router";
import { consultasEntrenamientos } from "../api/rest/entrenamientos";
import { useConsulta } from "../hooks/useConsulta";
import { categorias } from "../mocks/datos";
import EstadoCarga from "../components/EstadoCarga";
import MensajeError, { AvisoDatosGuardados, IndicadorActualizando } from "../components/MensajeError";
import TarjetaEntrenamiento from "../components/TarjetaEntrenamiento";
import Boton from "../components/ui/Boton";

// Página de inicio: entrenamientos obtenidos desde GET /api/entrenamientos (REST), con filtro por categoría
function Inicio() {
  const { datos: entrenamientos, cargando, actualizando, intento, error, reintentar } = useConsulta(
    consultasEntrenamientos.lista()
  );

  // El filtro vive en la URL (?categoria=cardio): se comparte y se conserva al volver desde un entrenamiento.
  // Cada cambio se escribe en la URL con replace: no llena el historial del navegador.
  const [parametros, setParametros] = useSearchParams();
  const categoria = parametros.get("categoria") ?? "";
  const cambiarCategoria = (nueva) => setParametros(nueva ? { categoria: nueva } : {}, { replace: true });

  const visibles = (entrenamientos ?? []).filter((e) => !categoria || e.categoria === categoria);

  return (
    <section>
      <div className="mb-6">
        <h2 className="titulo-pagina mb-1">Mis entrenamientos</h2>
        <p className="text-gray-600">Elige un entrenamiento para ver sus ejercicios y calorías estimadas.</p>
      </div>

      {cargando && <EstadoCarga texto="Cargando entrenamientos..." intento={intento} />}

      {!cargando && !entrenamientos && error && <MensajeError error={error} onReintentar={reintentar} />}

      {entrenamientos && (
        <>
          {error && <AvisoDatosGuardados error={error} onReintentar={reintentar} />}

          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div className="w-full sm:w-64">
              <label htmlFor="filtro-categoria" className="mb-1 block text-sm font-medium text-gray-700">
                Filtrar por categoría
              </label>
              <select
                id="filtro-categoria"
                className="campo"
                value={categoria}
                onChange={(e) => cambiarCategoria(e.target.value)}
              >
                <option value="">Todas las categorías</option>
                {Object.entries(categorias).map(([valor, etiqueta]) => (
                  <option key={valor} value={valor}>
                    {etiqueta}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex h-5 items-center">{actualizando && <IndicadorActualizando />}</div>
          </div>

          {visibles.length === 0 ? (
            <div className="tarjeta py-10 text-center">
              <p className="mb-4 text-gray-600">
                {categoria
                  ? `No hay entrenamientos de ${categorias[categoria]?.toLowerCase() ?? categoria}.`
                  : "No hay entrenamientos disponibles."}
              </p>
              {categoria && (
                <Boton variante="secundario" onClick={() => cambiarCategoria("")}>
                  Ver todos los entrenamientos
                </Boton>
              )}
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {visibles.map((entrenamiento) => (
                <TarjetaEntrenamiento key={entrenamiento.id} entrenamiento={entrenamiento} />
              ))}
            </div>
          )}
          <p className="mt-4 text-sm text-gray-500">
            Mostrando {visibles.length} de {entrenamientos.length} entrenamientos
          </p>
        </>
      )}
    </section>
  );
}

export default Inicio;
