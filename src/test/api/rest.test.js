import { http, HttpResponse } from "msw";
import { servidor } from "../setup";
import { pedirJSON, ErrorApi, ajustes } from "../../api/cliente";
import { consultasEntrenamientos } from "../../api/rest/entrenamientos";
import { cambiarEscenario } from "../../mocks/simulacion";

// Pruebas de la API REST mock: listado de entrenamientos y ficha, con sus errores
describe("API REST de entrenamientos", () => {
  it("lista los entrenamientos con título, duración y categoría", async () => {
    const entrenamientos = await pedirJSON("/api/entrenamientos");

    expect(entrenamientos.length).toBeGreaterThanOrEqual(5);
    for (const e of entrenamientos) {
      expect(e).toEqual(
        expect.objectContaining({
          id: expect.any(String),
          titulo: expect.any(String),
          duracionMinutos: expect.any(Number),
          categoria: expect.stringMatching(/^(cardio|fuerza|flexibilidad)$/),
        })
      );
    }
  });

  it("entrega la ficha de un entrenamiento por su código", async () => {
    const ficha = await pedirJSON("/api/entrenamientos/fuerza-tren-superior");
    expect(ficha).toEqual(
      expect.objectContaining({ id: "fuerza-tren-superior", categoria: "fuerza", duracionMinutos: 45 })
    );
  });

  it("responde 404 con mensaje y no reintenta un entrenamiento inexistente", async () => {
    const espia = jest.fn();
    servidor.use(
      http.get("/api/entrenamientos/:id", ({ request }) => {
        espia(request.url);
        return HttpResponse.json({ mensaje: "No existe" }, { status: 404 });
      })
    );

    const error = await pedirJSON("/api/entrenamientos/no-existe").catch((e) => e);
    expect(error).toBeInstanceOf(ErrorApi);
    expect(error.tipo).toBe("no-encontrado");
    expect(espia).toHaveBeenCalledTimes(1);
  });

  it("reintenta ante un 500 y se rinde tras los intentos", async () => {
    cambiarEscenario("error500");
    const error = await pedirJSON("/api/entrenamientos").catch((e) => e);
    expect(error.tipo).toBe("servidor");
    expect(error.estado).toBe(500);
  });

  it("recupera la lista cuando el servidor falla una vez", async () => {
    servidor.use(
      http.get("/api/entrenamientos", () => HttpResponse.json({ mensaje: "error" }, { status: 500 }), { once: true })
    );
    const entrenamientos = await consultasEntrenamientos.lista().pedir({});
    expect(entrenamientos.length).toBeGreaterThan(0);
  });

  it("clasifica la falta de conexión como 'red'", async () => {
    cambiarEscenario("sinConexion");
    const error = await pedirJSON("/api/entrenamientos").catch((e) => e);
    expect(error.tipo).toBe("red");
  });

  it("cancela la petición real cuando se supera el tiempo máximo", async () => {
    const tiempoOriginal = ajustes.tiempoMaximo;
    ajustes.tiempoMaximo = 30;
    const senales = [];
    // Simula un servidor que nunca responde y guarda la señal de cancelación de cada intento
    const fetchOriginal = globalThis.fetch;
    globalThis.fetch = (_url, opciones) => {
      senales.push(opciones.signal);
      return new Promise(() => {});
    };
    try {
      const error = await pedirJSON("/api/entrenamientos").catch((e) => e);
      expect(error.tipo).toBe("tiempo");
      expect(senales.length).toBe(3); // intento inicial + 2 reintentos
      expect(senales.every((s) => s.aborted)).toBe(true);
    } finally {
      ajustes.tiempoMaximo = tiempoOriginal;
      globalThis.fetch = fetchOriginal;
    }
  });
});
