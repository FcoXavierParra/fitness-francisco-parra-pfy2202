import { formatoCalorias, formatoDuracion, formatoSeries } from "../../utils/formato";

// Pruebas unitarias de funciones puras: misma entrada, misma salida, sin dependencias externas
describe("formatoDuracion", () => {
  test.each([
    [20, "20 min"],
    [45, "45 min"],
    [60, "1 h"],
    [90, "1 h 30 min"],
  ])("formatea %i minutos como %s", (minutos, esperado) => {
    expect(formatoDuracion(minutos)).toBe(esperado);
  });
});

describe("formatoCalorias", () => {
  test.each([
    [0, "0 kcal"],
    [280, "280 kcal"],
    [1200, "1.200 kcal"],
  ])("formatea %i como %s", (kcal, esperado) => {
    expect(formatoCalorias(kcal)).toBe(esperado);
  });
});

describe("formatoSeries", () => {
  it("muestra series por repeticiones", () => {
    expect(formatoSeries({ series: 4, repeticiones: 8 })).toBe("4 × 8 repeticiones");
  });

  it("con una sola repetición (cardio por tiempo) muestra solo las series", () => {
    expect(formatoSeries({ series: 8, repeticiones: 1 })).toBe("8 series");
    expect(formatoSeries({ series: 1, repeticiones: 1 })).toBe("1 serie");
  });
});
