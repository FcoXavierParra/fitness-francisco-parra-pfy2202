// 45 -> "45 min"; 90 -> "1 h 30 min"; 60 -> "1 h"
export const formatoDuracion = (minutos) => {
  const horas = Math.floor(minutos / 60);
  const resto = minutos % 60;
  if (horas === 0) return `${resto} min`;
  if (resto === 0) return `${horas} h`;
  return `${horas} h ${resto} min`;
};

// 280 -> "280 kcal"
export const formatoCalorias = (kcal) => `${kcal.toLocaleString("es-CL")} kcal`;

// Un ejercicio se describe como series × repeticiones: 4 × 8. Con 1 repetición (cardio por tiempo), solo las series.
export const formatoSeries = ({ series, repeticiones }) =>
  repeticiones === 1 ? `${series} ${series === 1 ? "serie" : "series"}` : `${series} × ${repeticiones} repeticiones`;
