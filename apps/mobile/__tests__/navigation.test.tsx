import React from 'react';
import { Alert } from 'react-native';
import { fireEvent, render, screen } from '@testing-library/react-native';
import App from '../src/App';

// Teste de comportamento (não só "renderiza"): navega entre abas e abre a recarga.
describe('navegação principal', () => {
  it('mostra o Dashboard e troca de aba', async () => {
    await render(<App />);
    expect(screen.getByText('Estimated range')).toBeTruthy();
    await fireEvent.press(screen.getByTestId('tab-Analytics'));
    expect(screen.getByText('Efficiency comparison')).toBeTruthy();
    expect(screen.getByText('Charging by type')).toBeTruthy();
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
    expect(screen.getByText('Campo Grande Green')).toBeTruthy();
    await fireEvent.press(screen.getByText('Fast ≥ 150 kW'));
    expect(screen.queryByText('Campo Grande Green')).toBeNull();
    expect(screen.getByText('Saldanha Fast Hub')).toBeTruthy();
  });

  it('Analytics muda o conteúdo ao trocar o período', async () => {
    await render(<App />);
    await fireEvent.press(screen.getByTestId('tab-Analytics'));
    expect(screen.getAllByText(/vs\. last month/).length).toBeGreaterThan(0);
    await fireEvent.press(screen.getByText('Year'));
    expect(screen.getAllByText(/vs\. last year/).length).toBeGreaterThan(0);
    expect(screen.queryByText(/vs\. last month/)).toBeNull();
  });

  it('Profile: abre telas internas, alterna preferência e faz logout', async () => {
    await render(<App />);
    await fireEvent.press(screen.getByTestId('tab-Profile'));
    await fireEvent.press(screen.getByText('Notifications'));
    expect(screen.getByText('Charging updates')).toBeTruthy();
    await fireEvent.press(screen.getByLabelText('Go back'));
    // Alert é nativo: o teste aciona o botão destrutivo manualmente.
    const spy = jest.spyOn(Alert, 'alert').mockImplementation((_t, _m, buttons) => buttons?.find((b) => b.style === 'destructive')?.onPress?.());
    await fireEvent.press(screen.getByText('Log Out'));
    expect(screen.getByText('Welcome back')).toBeTruthy();
    spy.mockRestore();
  });
});
