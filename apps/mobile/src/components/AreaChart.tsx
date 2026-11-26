import React, { useMemo, useState } from 'react';
import { LayoutChangeEvent, View } from 'react-native';
import Svg, { Defs, LinearGradient, Line, Path, Stop, Text as SvgText } from 'react-native-svg';
import { colors } from '../theme';

interface AreaChartProps {
  values: number[];
  xLabels: string[];
  yMin: number;
  yMax: number;
  yStep: number;
  height?: number;
}

const PAD = { left: 28, right: 6, top: 8, bottom: 22 };

export function AreaChart({ values, xLabels, yMin, yMax, yStep, height = 170 }: AreaChartProps) {
  const [width, setWidth] = useState(0);
  const onLayout = (e: LayoutChangeEvent) => setWidth(e.nativeEvent.layout.width);

  // useMemo: o cálculo dos caminhos SVG é O(n) e só precisa refazer quando
  // dados ou largura mudam, não a cada re-render do pai.
  const { line, area, ticks } = useMemo(() => {
    const w = width - PAD.left - PAD.right;
    const h = height - PAD.top - PAD.bottom;
    const x = (i: number) => PAD.left + (values.length <= 1 ? 0 : (i / (values.length - 1)) * w);
    const span = yMax - yMin;
    // Valores fora do domínio são limitados; span 0 não divide por zero.
    const y = (v: number) => PAD.top + h - ((Math.min(yMax, Math.max(yMin, v)) - yMin) / (span || 1)) * h;
    const pts = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`);
    const linePath = pts.length ? `M${pts.join(' L')}` : '';
    const areaPath = pts.length ? `${linePath} L${x(values.length - 1)},${PAD.top + h} L${x(0)},${PAD.top + h} Z` : '';
    const t: { v: number; y: number }[] = [];
    // Ticks por índice inteiro (sem acumular erro de ponto flutuante) e com passo validado
    // (yStep <= 0 geraria laço infinito).
    const step = yStep > 0 ? yStep : span;
    if (span > 0) {
      const count = Math.floor(span / step + 1e-9);
      for (let i = 0; i <= count; i++) t.push({ v: Number((yMin + i * step).toFixed(4)), y: y(yMin + i * step) });
    }
    return { line: linePath, area: areaPath, ticks: t, x };
  }, [values, width, height, yMin, yMax, yStep]);

  return (
    <View onLayout={onLayout} style={{ height }}>
      {width > 0 && (
        <Svg width={width} height={height}>
          <Defs>
            <LinearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor={colors.primary} stopOpacity="0.55" />
              <Stop offset="1" stopColor={colors.primary} stopOpacity="0.02" />
            </LinearGradient>
          </Defs>
          {ticks.map((t) => (
            <React.Fragment key={t.v}>
              <Line x1={PAD.left} x2={width - PAD.right} y1={t.y} y2={t.y} stroke={colors.border} strokeWidth={0.5} />
              <SvgText x={PAD.left - 6} y={t.y + 3} fill={colors.textSecondary} fontSize={9} textAnchor="end">{t.v}</SvgText>
            </React.Fragment>
          ))}
          <Path d={area} fill="url(#areaFill)" />
          <Path d={line} stroke={colors.primary} strokeWidth={2} fill="none" strokeLinejoin="round" strokeLinecap="round" />
          {xLabels.map((l, i) => (
            <SvgText key={l} x={PAD.left + (i / Math.max(1, xLabels.length - 1)) * (width - PAD.left - PAD.right)}
              y={height - 6} fill={colors.textSecondary} fontSize={9} textAnchor={i === 0 ? 'start' : i === xLabels.length - 1 ? 'end' : 'middle'}>
              {l}
            </SvgText>
          ))}
        </Svg>
      )}
    </View>
  );
}
