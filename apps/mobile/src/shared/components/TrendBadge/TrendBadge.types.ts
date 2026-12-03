export interface TrendBadgeProps {
  pct: number; // variação em %, com sinal
  goodWhenDown?: boolean; // consumo/custo: cair é bom
  suffix?: string;
}
