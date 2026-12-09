import { gql } from "@apollo/client";

// Consulta GraphQL de ejercicios y calorías de un entrenamiento. El nombre de la operación
// (DetalleEntrenamiento) es el que usa el handler de MSW en src/mocks/graphql.js.
// El contrato completo está en schema.graphql.
export const DETALLE_ENTRENAMIENTO = gql`
  query DetalleEntrenamiento($id: ID!) {
    entrenamiento(id: $id) {
      id
      caloriasQuemadas
      ejercicios {
        nombre
        series
        repeticiones
      }
    }
  }
`;
