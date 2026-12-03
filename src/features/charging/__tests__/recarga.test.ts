import { potenciaRecargaKw, estimarMinutosRestantes, formatarDuracao, autonomiaKm } from '@/features/charging/utils/recarga';

describe('regras de recarga', () => {
  it('mantém potência de pico até 80% e reduz depois', () => {
    expect(potenciaRecargaKw(50)).toBe(11);
    expect(potenciaRecargaKw(80)).toBe(11);
    expect(potenciaRecargaKw(95)).toBeLessThan(11);
    expect(potenciaRecargaKw(100)).toBeCloseTo(3.3); // piso de 30%
  });

  it('estima o tempo restante a partir da energia que falta', () => {
    // 22% de 60 kWh = 13,2 kWh a 11 kW com 87% de eficiência ≈ 83 min
    expect(estimarMinutosRestantes(78, 100, 11)).toBe(83);
  });

  it('retorna 0 quando já atingiu o alvo ou a potência é inválida', () => {
    expect(estimarMinutosRestantes(100, 100, 11)).toBe(0);
    expect(estimarMinutosRestantes(50, 100, 0)).toBe(0);
  });

  it('formata duração e autonomia', () => {
    expect(formatarDuracao(83)).toBe('1h 23m');
    expect(formatarDuracao(45)).toBe('45m');
    expect(formatarDuracao(0)).toBe('0m');
    expect(autonomiaKm(78)).toBe(320);
  });
});
