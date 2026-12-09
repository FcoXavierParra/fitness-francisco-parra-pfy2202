import { http, HttpResponse } from "msw";
import { entrenamientos } from "./datos";
import { simularEscenario } from "./falla";
import { handlersGraphql } from "./graphql";

// API REST simulada con MSW. Cada handler intercepta una ruta GET y responde JSON,
// igual que lo haría un backend real.
//
//   GET /api/entrenamientos        Lista de entrenamientos (título, duración y categoría)
//   GET /api/entrenamientos/:id    Ficha de un entrenamiento (404 si no existe)
//
// Los ejercicios y las calorías no están aquí: se consultan por GraphQL (graphql.js).

const handlersRest = [
  http.get("/api/entrenamientos", async () => {
    const falla = await simularEscenario();
    if (falla) return falla;

    return HttpResponse.json(entrenamientos);
  }),

  http.get("/api/entrenamientos/:id", async ({ params }) => {
    const falla = await simularEscenario();
    if (falla) return falla;

    const entrenamiento = entrenamientos.find((e) => e.id === params.id);
    if (!entrenamiento) {
      return HttpResponse.json({ mensaje: `No existe un entrenamiento con el código "${params.id}"` }, { status: 404 });
    }
    return HttpResponse.json(entrenamiento);
  }),
];

// Lista única de handlers: la usan el Service Worker del sitio y las pruebas (msw/node)
export const handlers = [...handlersRest, ...handlersGraphql];
