import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react-native';
import { Button } from '@/shared/components/Button';
import { Chip } from '@/shared/components/Chip';
import { ErrorState } from '@/shared/components/ErrorState';
import { SegmentedControl } from '@/shared/components/SegmentedControl';

describe('Button', () => {
  it('dispara onPress', async () => {
    const onPress = jest.fn();
    await render(<Button label="Save" onPress={onPress} />);
    await fireEvent.press(screen.getByText('Save'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });
  it('desabilitado não dispara onPress e expõe o estado para acessibilidade', async () => {
    const onPress = jest.fn();
    await render(<Button label="Save" onPress={onPress} disabled />);
    await fireEvent.press(screen.getByText('Save'));
    expect(onPress).not.toHaveBeenCalled();
    expect(screen.getByRole('button').props.accessibilityState).toMatchObject({ disabled: true });
  });
  it('em loading troca o rótulo pelo indicador e bloqueia o toque', async () => {
    const onPress = jest.fn();
    await render(<Button label="Save" onPress={onPress} loading />);
    expect(screen.queryByText('Save')).toBeNull();
    expect(screen.getByRole('button').props.accessibilityState).toMatchObject({ busy: true, disabled: true });
  });
});

describe('Chip', () => {
  it('reflete o estado ativo na acessibilidade', async () => {
    await render(<Chip label="Fast" active onPress={() => {}} />);
    expect(screen.getByRole('button').props.accessibilityState).toMatchObject({ selected: true });
  });
});

describe('SegmentedControl', () => {
  const options = [
    { value: 'a', label: 'Alpha' },
    { value: 'b', label: 'Beta' },
  ] as const;
  it('marca a opção selecionada e notifica a troca', async () => {
    const onChange = jest.fn();
    await render(<SegmentedControl options={options} value="a" onChange={onChange} />);
    const tabs = screen.getAllByRole('tab');
    expect(tabs[0].props.accessibilityState).toMatchObject({ selected: true });
    await fireEvent.press(screen.getByText('Beta'));
    expect(onChange).toHaveBeenCalledWith('b');
  });
});

describe('ErrorState', () => {
  it('mostra a ação de tentar novamente só quando há onRetry', async () => {
    const onRetry = jest.fn();
    const { rerender } = await render(<ErrorState onRetry={onRetry} />);
    await fireEvent.press(screen.getByText('Try again'));
    expect(onRetry).toHaveBeenCalledTimes(1);
    await rerender(<ErrorState />);
    expect(screen.queryByText('Try again')).toBeNull();
  });
});
