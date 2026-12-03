/* eslint-disable no-bitwise -- o PRNG depende de aritmética de bits de 32 bits */
// mulberry32: PRNG pequeno e determinístico. A mesma semente gera a mesma sequência,
// então nada de Math.random no render (que mudaria a cada atualização) e fica testável.
export function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
