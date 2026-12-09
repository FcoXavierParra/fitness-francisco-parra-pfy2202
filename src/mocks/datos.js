// Datos simulados de los entrenamientos. Son la fuente de MSW para la API REST (listado y ficha)
// y para la API GraphQL (ejercicios y calorías).

// Categorías válidas: la clave es el valor que viaja en la API; el texto es el que muestra la interfaz
export const categorias = {
  cardio: "Cardio",
  fuerza: "Fuerza",
  flexibilidad: "Flexibilidad",
};

// Datos generales (REST): título, duración en minutos y categoría
export const entrenamientos = [
  { id: "fuerza-tren-superior", titulo: "Tren superior básico", duracionMinutos: 45, categoria: "fuerza" },
  { id: "fuerza-tren-inferior", titulo: "Tren inferior con peso corporal", duracionMinutos: 40, categoria: "fuerza" },
  { id: "cardio-intervalos", titulo: "Intervalos de cardio", duracionMinutos: 30, categoria: "cardio" },
  { id: "cardio-continuo", titulo: "Cardio continuo suave", duracionMinutos: 35, categoria: "cardio" },
  { id: "movilidad-matutina", titulo: "Movilidad matutina", duracionMinutos: 20, categoria: "flexibilidad" },
];

// Detalle (GraphQL): ejercicios y calorías quemadas, indexados por el id del entrenamiento
export const detalles = {
  "fuerza-tren-superior": {
    caloriasQuemadas: 280,
    ejercicios: [
      { nombre: "Press de banca", series: 4, repeticiones: 8 },
      { nombre: "Remo con mancuerna", series: 3, repeticiones: 10 },
      { nombre: "Press militar", series: 3, repeticiones: 10 },
    ],
  },
  "fuerza-tren-inferior": {
    caloriasQuemadas: 260,
    ejercicios: [
      { nombre: "Sentadilla", series: 4, repeticiones: 12 },
      { nombre: "Zancadas", series: 3, repeticiones: 10 },
      { nombre: "Puente de glúteo", series: 3, repeticiones: 15 },
    ],
  },
  "cardio-intervalos": {
    caloriasQuemadas: 320,
    ejercicios: [
      { nombre: "Carrera rápida (30 s)", series: 8, repeticiones: 1 },
      { nombre: "Saltos de tijera", series: 3, repeticiones: 40 },
    ],
  },
  "cardio-continuo": {
    caloriasQuemadas: 210,
    ejercicios: [
      { nombre: "Caminata rápida", series: 1, repeticiones: 1 },
      { nombre: "Bicicleta estática", series: 1, repeticiones: 1 },
    ],
  },
  "movilidad-matutina": {
    caloriasQuemadas: 60,
    ejercicios: [
      { nombre: "Estiramiento de isquiotibiales", series: 2, repeticiones: 30 },
      { nombre: "Gato-vaca", series: 2, repeticiones: 10 },
    ],
  },
};
