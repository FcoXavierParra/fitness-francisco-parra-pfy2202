import { pedirJSON } from "../cliente";

// Consultas REST de entrenamientos. Cada una tiene una clave de caché y la función que hace la petición.
// useConsulta (src/hooks/useConsulta.js) recibe el resultado de estas funciones.
export const consultasEntrenamientos = {
  lista: () => ({
    clave: "entrenamientos",
    pedir: (opciones) => pedirJSON("/api/entrenamientos", opciones),
  }),
  detalle: (id) => ({
    clave: `entrenamiento:${id}`,
    pedir: (opciones) => pedirJSON(`/api/entrenamientos/${encodeURIComponent(id)}`, opciones),
  }),
};
