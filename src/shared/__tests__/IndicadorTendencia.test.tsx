import React from 'react';
import { render, screen } from '@testing-library/react-native';
import { IndicadorTendencia } from '@/shared/components/TrendBadge';
import { colors } from '@/shared/theme';

// Regressão da revisão: a UI nunca deve mostrar "boa notícia" quando o dado é ruim.
describe('IndicadorTendencia', () => {
  it('consumo caindo é bom (verde, seta para baixo)', async () => {
    await render(<IndicadorTendencia pct={-12} goodWhenDown />);
    const node = screen.getByText(/12%/);
    expect(node.props.children.join('')).toContain('↓');
    expect(node).toHaveStyle({ color: colors.energy });
  });

  it('consumo subindo é ruim (vermelho, seta para cima)', async () => {
    await render(<IndicadorTendencia pct={9} goodWhenDown />);
    const node = screen.getByText(/9%/);
    expect(node.props.children.join('')).toContain('↑');
    expect(node).toHaveStyle({ color: colors.primary });
  });

  it('variação zero é neutra', async () => {
    await render(<IndicadorTendencia pct={0} />);
    expect(screen.getByText(/0%/)).toHaveStyle({ color: colors.textSecondary });
  });
});
