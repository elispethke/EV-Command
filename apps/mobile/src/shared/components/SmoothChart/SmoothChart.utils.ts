// Amostras desenhadas: dados de 7, 12 ou 30 pontos viram a mesma malha e podem "morfar".
export const SAMPLE_COUNT = 72;

// Interpolação Catmull-Rom: curva suave que passa pelos pontos reais (sem "quinas" de linha reta).
export function resample(values: number[]): number[] {
  const out: number[] = [];
  const last = values.length - 1;
  for (let k = 0; k < SAMPLE_COUNT; k++) {
    const u = (k / (SAMPLE_COUNT - 1)) * last;
    const i = Math.min(last - 1, Math.floor(u));
    const f = u - i;
    const p0 = values[Math.max(0, i - 1)],
      p1 = values[i],
      p2 = values[Math.min(last, i + 1)],
      p3 = values[Math.min(last, i + 2)];
    out.push(0.5 * (2 * p1 + (-p0 + p2) * f + (2 * p0 - 5 * p1 + 4 * p2 - p3) * f * f + (-p0 + 3 * p1 - 3 * p2 + p3) * f * f * f));
  }
  return out;
}

export const domainOf = (v: number[]) => {
  const lo = Math.min(...v),
    hi = Math.max(...v),
    pad = (hi - lo || 1) * 0.18;
  return [lo - pad, hi + pad];
};
