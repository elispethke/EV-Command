// Regras de negócio da recarga: funções puras, sem React, testáveis isoladamente.
export const BATTERY_CAPACITY_KWH = 60;
export const KM_PER_PERCENT = 4.1;
const CHARGE_EFFICIENCY = 0.87; // perdas (calor, conversão) entre a tomada e a bateria

// Curva de potência simplificada: potência de pico até 80% e redução (taper) depois,
// como em baterias reais, para proteger as células. Linear de 100% do pico (em 80%) a 30% (em 100%).
export function potenciaRecargaKw(socPct: number, peakKw = 11): number {
  if (socPct < 80) return peakKw;
  const taper = Math.min(1, (socPct - 80) / 20);
  return peakKw * (1 - 0.7 * taper);
}

// Tempo restante = energia que falta / potência efetiva. Complexidade O(1).
export function estimarMinutosRestantes(socPct: number, targetPct: number, powerKw: number, capacityKwh = BATTERY_CAPACITY_KWH): number {
  if (targetPct <= socPct || powerKw <= 0) return 0;
  const energyKwh = ((targetPct - socPct) / 100) * capacityKwh;
  return Math.round((energyKwh / (powerKw * CHARGE_EFFICIENCY)) * 60);
}

export function formatarDuracao(minutes: number): string {
  if (minutes <= 0) return '0m';
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}

export const autonomiaKm = (socPct: number): number => Math.round(socPct * KM_PER_PERCENT);
