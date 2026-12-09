import { graphql, HttpResponse } from "msw";
import { detalles, entrenamientos } from "./datos";
import { simularEscenario } from "./falla";

// API GraphQL simulada con MSW. Responde a la operación "DetalleEntrenamiento" enviada por POST /graphql.
// El esquema completo está en schema.graphql.
//
//   query DetalleEntrenamiento($id: ID!) {
//     entrenamiento(id: $id) { id caloriasQuemadas ejercicios { nombre series repeticiones } }
//   }
//
// Un entrenamiento inexistente responde HTTP 200 con "errors" (así lo define la especificación de GraphQL).

export const handlersGraphql = [
  graphql.query("DetalleEntrenamiento", async ({ variables }) => {
    const falla = await simularEscenario();
    if (falla) return falla;

    const { id } = variables;
    const general = entrenamientos.find((e) => e.id === id);
    const detalle = detalles[id];
    if (!general || !detalle) {
      return HttpResponse.json({
        data: { entrenamiento: null },
        errors: [{ message: `No existe un entrenamiento con el código "${id}"`, extensions: { code: "NOT_FOUND" } }],
      });
    }

    return HttpResponse.json({
      data: {
        entrenamiento: {
          __typename: "Entrenamiento",
          id,
          caloriasQuemadas: detalle.caloriasQuemadas,
          ejercicios: detalle.ejercicios.map((ejercicio) => ({ __typename: "Ejercicio", ...ejercicio })),
        },
      },
    });
  }),
];
