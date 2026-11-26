import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react-native';
import App from '../src/App';

// Teste de comportamento (não só "renderiza"): navega entre abas e abre a recarga.
describe('navegação principal', () => {
  it('mostra o Dashboard e troca de aba', async () => {
    await render(<App />);
    expect(screen.getByText('Estimated range')).toBeTruthy();
    await fireEvent.press(screen.getByTestId('tab-Analytics'));
    expect(screen.getByText('Energy Consumption')).toBeTruthy();
    expect(screen.getByText('Charging by Type')).toBeTruthy();
  });

  it('abre a sessão de recarga pelo atalho Charge e volta', async () => {
    await render(<App />);
    await fireEvent.press(screen.getByLabelText('Charge'));
    expect(screen.getByText('Charging Session')).toBeTruthy();
    await fireEvent.press(screen.getByLabelText('Go back'));
    expect(screen.getByText('Estimated range')).toBeTruthy();
  });

  it('filtra estações por potência', async () => {
    await render(<App />);
    await fireEvent.press(screen.getByTestId('tab-Stations'));
    expect(screen.getByText('GreenCharge')).toBeTruthy();
    await fireEvent.press(screen.getByText('Fast (≥ 150 kW)'));
    expect(screen.queryByText('GreenCharge')).toBeNull();
    expect(screen.getByText('ChargeHub')).toBeTruthy();
  });
});
