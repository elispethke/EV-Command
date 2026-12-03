import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react-native';
import { Botao } from '@/shared/components/Button';
import { Etiqueta } from '@/shared/components/Chip';
import { EstadoErro } from '@/shared/components/ErrorState';
import { ControleSegmentado } from '@/shared/components/SegmentedControl';

describe('Botao', () => {
  it('dispara onPress', async () => {
    const onPress = jest.fn();
    await render(<Botao label="Save" onPress={onPress} />);
    await fireEvent.press(screen.getByText('Save'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });
  it('desabilitado não dispara onPress e expõe o estado para acessibilidade', async () => {
    const onPress = jest.fn();
    await render(<Botao label="Save" onPress={onPress} disabled />);
    await fireEvent.press(screen.getByText('Save'));
    expect(onPress).not.toHaveBeenCalled();
    expect(screen.getByRole('button').props.accessibilityState).toMatchObject({ disabled: true });
  });
  it('em loading troca o rótulo pelo indicador e bloqueia o toque', async () => {
    const onPress = jest.fn();
    await render(<Botao label="Save" onPress={onPress} loading />);
    expect(screen.queryByText('Save')).toBeNull();
    expect(screen.getByRole('button').props.accessibilityState).toMatchObject({ busy: true, disabled: true });
  });
});

describe('Etiqueta', () => {
  it('reflete o estado ativo na acessibilidade', async () => {
    await render(<Etiqueta label="Fast" active onPress={() => {}} />);
    expect(screen.getByRole('button').props.accessibilityState).toMatchObject({ selected: true });
  });
});

describe('ControleSegmentado', () => {
  const options = [
    { value: 'a', label: 'Alpha' },
    { value: 'b', label: 'Beta' },
  ] as const;
  it('marca a opção selecionada e notifica a troca', async () => {
    const onChange = jest.fn();
    await render(<ControleSegmentado options={options} value="a" onChange={onChange} />);
    const tabs = screen.getAllByRole('tab');
    expect(tabs[0].props.accessibilityState).toMatchObject({ selected: true });
    await fireEvent.press(screen.getByText('Beta'));
    expect(onChange).toHaveBeenCalledWith('b');
  });
});

describe('EstadoErro', () => {
  it('mostra a ação de tentar novamente só quando há onRetry', async () => {
    const onRetry = jest.fn();
    const { rerender } = await render(<EstadoErro onRetry={onRetry} />);
    await fireEvent.press(screen.getByText('Try again'));
    expect(onRetry).toHaveBeenCalledTimes(1);
    await rerender(<EstadoErro />);
    expect(screen.queryByText('Try again')).toBeNull();
  });
});
