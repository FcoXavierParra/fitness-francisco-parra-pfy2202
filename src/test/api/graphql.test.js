import { graphql } from "msw";
import { servidor } from "../setup";
import { clienteGraphQL } from "../../api/graphql/apolloClient";
import { DETALLE_ENTRENAMIENTO } from "../../api/graphql/consultas";
import { traducirErrorGraphQL } from "../../api/graphql/errores";
import { cambiarEscenario } from "../../mocks/simulacion";

// Pruebas de la API GraphQL mock, consultada con Apollo Client
const consultar = (variables, fetchPolicy = "no-cache") =>
  clienteGraphQL.query({ query: DETALLE_ENTRENAMIENTO, variables, fetchPolicy });

describe("API GraphQL de ejercicios y calorías", () => {
  it("devuelve los ejercicios con series, repeticiones y las calorías quemadas", async () => {
    const { data } = await consultar({ id: "fuerza-tren-superior" });
    const { entrenamiento } = data;

    expect(entrenamiento.id).toBe("fuerza-tren-superior");
    expect(entrenamiento.caloriasQuemadas).toBe(280);
    expect(entrenamiento.ejercicios).toHaveLength(3);
    expect(entrenamiento.ejercicios[0]).toEqual({
      __typename: "Ejercicio",
      nombre: "Press de banca",
      series: 4,
      repeticiones: 8,
    });
  });

  it("cada entrenamiento de la lista tiene detalle por GraphQL", async () => {
    const { data } = await consultar({ id: "cardio-intervalos" });
    expect(data.entrenamiento.ejercicios.length).toBeGreaterThan(0);
    expect(data.entrenamiento.caloriasQuemadas).toBeGreaterThan(0);
  });

  it("un entrenamiento inexistente responde errores GraphQL con código NOT_FOUND", async () => {
    const error = await consultar({ id: "no-existe" }).catch((e) => e);

    const traducido = traducirErrorGraphQL(error);
    expect(traducido.tipo).toBe("no-encontrado");
    expect(traducido.message).toMatch(/no-existe/);
  });

  it("un 500 del servidor se traduce a 'servidor' tras reintentar", async () => {
    cambiarEscenario("error500");
    const error = await consultar({ id: "cardio-continuo" }).catch((e) => e);
    expect(traducirErrorGraphQL(error).tipo).toBe("servidor");
  });

  it("sin conexión se traduce a 'red'", async () => {
    cambiarEscenario("sinConexion");
    const error = await consultar({ id: "movilidad-matutina" }).catch((e) => e);
    expect(traducirErrorGraphQL(error).tipo).toBe("red");
  });

  it("la caché de Apollo evita una segunda petición con las mismas variables", async () => {
    // El resolver cuenta las peticiones y devuelve undefined: MSW sigue con el handler real
    let peticiones = 0;
    servidor.use(
      graphql.query("DetalleEntrenamiento", () => {
        peticiones += 1;
      })
    );

    await consultar({ id: "cardio-continuo" }, "cache-first");
    await consultar({ id: "cardio-continuo" }, "cache-first");
    expect(peticiones).toBe(1); // la segunda consulta sale de la caché de Apollo

    await clienteGraphQL.clearStore();
    await consultar({ id: "cardio-continuo" }, "cache-first");
    expect(peticiones).toBe(2); // con la caché vacía vuelve a pedirse al servidor
  });
});
