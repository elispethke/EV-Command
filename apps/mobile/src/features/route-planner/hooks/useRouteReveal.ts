import { useEffect, useState } from 'react';
import { DRAW_MS } from '@/features/route-planner/constants/route';

// Revela a polilinha aos poucos (efeito "rota sendo traçada"). O contador avança por tempo
// decorrido (não por frame), então a duração é a mesma em qualquer taxa de atualização.
export function useRouteReveal(total: number, runKey: number) {
  const [count, setCount] = useState(2);
  useEffect(() => {
    let raf = 0;
    const start = Date.now();
    const tick = () => {
      const p = Math.min(1, (Date.now() - start) / DRAW_MS);
      const eased = 1 - (1 - p) ** 3;
      setCount(Math.max(2, Math.round(eased * total)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [total, runKey]);
  return count;
}
