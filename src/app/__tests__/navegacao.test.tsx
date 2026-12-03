import React from 'react';
import { Alert } from 'react-native';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import App from '@/app/App';
import { useArmazenamentoAutenticacao } from '@/features/authentication/store/armazenamentoAutenticacao';
import * as fbAuth from '@/features/authentication/services/servicoAutenticacao';
import { clienteQuery } from '@/infrastructure/api';
import { UsuarioAutenticado } from '@/features/authentication/types/autenticacao.tipos';

// O módulo do Firebase é substituído: os testes cobrem NOSSA lógica (fluxo, validação, rotas),
// não o SDK nativo. A integração real foi validada no simulador contra o projeto Firebase.
jest.mock('@/features/authentication/services/servicoAutenticacao', () => ({
  aoMudarAutenticacao: jest.fn(),
  entrarComEmail: jest.fn(),
  cadastrarComEmail: jest.fn(),
  entrarComGoogle: jest.fn(),
  enviarEmailRedefinicao: jest.fn(),
  sair: jest.fn(),
  mensagemErroAutenticacao: jest.fn((e: { code?: string }) =>
    e?.code === 'auth/invalid-credential' ? 'Incorrect email or password.' : 'Something went wrong. Please try again.',
  ),
}));

jest.mock('@/infrastructure/firebase/emuladores', () => ({ conectarEmuladoresSeAtivo: jest.fn() }));

const fb = fbAuth as jest.Mocked<typeof fbAuth>;
const fakeUser = { uid: 'u1', displayName: 'Elis Demo', email: 'elis@example.com' } as unknown as UsuarioAutenticado;

let emitAuth: (u: UsuarioAutenticado | null) => void = () => {};
function mockAuthListener(initial: UsuarioAutenticado | null) {
  fb.aoMudarAutenticacao.mockImplementation(cb => {
    emitAuth = cb;
    cb(initial);
    return () => {};
  });
}
const resetStore = (patch: Partial<ReturnType<typeof useArmazenamentoAutenticacao.getState>> = {}) =>
  useArmazenamentoAutenticacao.setState({ user: null, initializing: true, introDone: false, ...patch });

const slideEnter = async () =>
  fireEvent(screen.getByLabelText('Enter'), 'accessibilityAction', { nativeEvent: { actionName: 'activate' } });

beforeEach(() => {
  jest.useFakeTimers();
  jest.clearAllMocks();
  clienteQuery.clear();
  resetStore();
});
afterEach(() => {
  jest.useRealTimers();
});

describe('fluxo de entrada e proteção de rotas', () => {
  it('sem sessão: Splash → Enter → Login, e a Home não existe', async () => {
    mockAuthListener(null);
    await render(<App />);
    await act(async () => {
      jest.advanceTimersByTime(2500);
    });
    await slideEnter();
    expect(screen.getByText('Welcome Back')).toBeTruthy();
    expect(screen.queryByText('Estimated range')).toBeNull();
  });

  it('com sessão válida: Splash → Home direto, sem passar pelo Login', async () => {
    mockAuthListener(fakeUser);
    await render(<App />);
    expect(screen.queryByText('Estimated range')).toBeNull(); // enquanto a Splash roda, nada é decidido
    await act(async () => {
      jest.advanceTimersByTime(2500);
    });
    expect(screen.getByText('Estimated range')).toBeTruthy();
    expect(screen.queryByText('Welcome Back')).toBeNull();
  });

  it('login válido chama o Firebase e libera a Home', async () => {
    mockAuthListener(null);
    fb.entrarComEmail.mockImplementation(async () => {
      emitAuth(fakeUser);
      return fakeUser;
    });
    await render(<App />);
    await act(async () => {
      jest.advanceTimersByTime(2500);
    });
    await slideEnter();
    await fireEvent.changeText(screen.getByLabelText('Email'), 'elis@example.com');
    await fireEvent.changeText(screen.getByLabelText('Password'), 'secret123');
    await fireEvent.press(screen.getByTestId('login-submit'));
    await waitFor(() => expect(screen.getByText('Estimated range')).toBeTruthy());
    expect(fb.entrarComEmail).toHaveBeenCalledWith('elis@example.com', 'secret123');
  });

  it('login com senha incorreta mostra o erro e permanece no Login', async () => {
    mockAuthListener(null);
    fb.entrarComEmail.mockRejectedValue({ code: 'auth/invalid-credential' });
    await render(<App />);
    await act(async () => {
      jest.advanceTimersByTime(2500);
    });
    await slideEnter();
    await fireEvent.changeText(screen.getByLabelText('Email'), 'elis@example.com');
    await fireEvent.changeText(screen.getByLabelText('Password'), 'errada');
    await fireEvent.press(screen.getByTestId('login-submit'));
    await waitFor(() => expect(screen.getByText('Incorrect email or password.')).toBeTruthy());
    expect(screen.getByText('Welcome Back')).toBeTruthy();
  });

  it('login com campos vazios valida antes de chamar o Firebase', async () => {
    mockAuthListener(null);
    await render(<App />);
    await act(async () => {
      jest.advanceTimersByTime(2500);
    });
    await slideEnter();
    await fireEvent.press(screen.getByTestId('login-submit'));
    await waitFor(() => expect(screen.getByText('Email is required')).toBeTruthy());
    expect(fb.entrarComEmail).not.toHaveBeenCalled();
  });

  it('cadastro: e-mail inválido e senhas diferentes não chegam ao Firebase', async () => {
    mockAuthListener(null);
    await render(<App />);
    await act(async () => {
      jest.advanceTimersByTime(2500);
    });
    await slideEnter();
    await fireEvent.press(screen.getByLabelText('Sign Up'));
    await fireEvent.changeText(screen.getByLabelText('Full Name'), 'Elis');
    await fireEvent.changeText(screen.getByLabelText('Email'), 'ruim');
    await fireEvent.changeText(screen.getByLabelText('Password'), 'secret123');
    await fireEvent.changeText(screen.getByLabelText('Confirm Password'), 'diferente1');
    await fireEvent.press(screen.getByTestId('register-submit'));
    await waitFor(() => expect(screen.getByText('Enter a valid email')).toBeTruthy());
    expect(screen.getByText('Passwords do not match')).toBeTruthy();
    expect(fb.cadastrarComEmail).not.toHaveBeenCalled();
  });

  it('cadastro válido cria a conta e entra na Home', async () => {
    mockAuthListener(null);
    fb.cadastrarComEmail.mockImplementation(async () => {
      emitAuth(fakeUser);
      return fakeUser;
    });
    await render(<App />);
    await act(async () => {
      jest.advanceTimersByTime(2500);
    });
    await slideEnter();
    await fireEvent.press(screen.getByLabelText('Sign Up'));
    await fireEvent.changeText(screen.getByLabelText('Full Name'), 'Elis Demo');
    await fireEvent.changeText(screen.getByLabelText('Email'), 'elis@example.com');
    await fireEvent.changeText(screen.getByLabelText('Password'), 'secret123');
    await fireEvent.changeText(screen.getByLabelText('Confirm Password'), 'secret123');
    await fireEvent.press(screen.getByLabelText('Accept Terms of Service and Privacy Policy'));
    await fireEvent.press(screen.getByTestId('register-submit'));
    await waitFor(() => expect(screen.getByText('Estimated range')).toBeTruthy());
    expect(fb.cadastrarComEmail).toHaveBeenCalledWith('Elis Demo', 'elis@example.com', 'secret123');
  });

  it('recuperação de senha envia o e-mail e informa o usuário', async () => {
    mockAuthListener(null);
    fb.enviarEmailRedefinicao.mockResolvedValue(undefined);
    await render(<App />);
    await act(async () => {
      jest.advanceTimersByTime(2500);
    });
    await slideEnter();
    await fireEvent.press(screen.getByText('Forgot your password?'));
    await fireEvent.changeText(screen.getByLabelText('Email'), 'elis@example.com');
    await fireEvent.press(screen.getByTestId('forgot-submit'));
    await waitFor(() => expect(screen.getByText(/reset link is on its way/)).toBeTruthy());
    expect(fb.enviarEmailRedefinicao).toHaveBeenCalledWith('elis@example.com');
  });

  it('login com Google chama o provedor Google', async () => {
    mockAuthListener(null);
    fb.entrarComGoogle.mockImplementation(async () => {
      emitAuth(fakeUser);
      return fakeUser;
    });
    await render(<App />);
    await act(async () => {
      jest.advanceTimersByTime(2500);
    });
    await slideEnter();
    await fireEvent.press(screen.getByLabelText('Continue with Google'));
    await waitFor(() => expect(screen.getByText('Estimated range')).toBeTruthy());
    expect(fb.entrarComGoogle).toHaveBeenCalled();
  });

  it('logout volta ao Login e remove a Home', async () => {
    mockAuthListener(fakeUser);
    fb.sair.mockImplementation(async () => {
      emitAuth(null);
    });
    await render(<App />);
    await act(async () => {
      jest.advanceTimersByTime(2500);
    });
    await fireEvent.press(screen.getByTestId('tab-Profile'));
    const spy = jest.spyOn(Alert, 'alert').mockImplementation((_t, _m, b) => b?.find(x => x.style === 'destructive')?.onPress?.());
    await fireEvent.press(screen.getByText('Log Out'));
    await waitFor(() => expect(screen.getByText('Welcome Back')).toBeTruthy());
    expect(fb.sair).toHaveBeenCalled();
    expect(screen.queryByText('Estimated range')).toBeNull();
    spy.mockRestore();
  });
});

describe('navegação principal (autenticado)', () => {
  beforeEach(() => resetStore({ user: fakeUser, initializing: false, introDone: true }));
  const open = async () => {
    mockAuthListener(fakeUser);
    await render(<App />);
  };

  it('mostra o Dashboard e troca de aba', async () => {
    await open();
    expect(screen.getByText('Estimated range')).toBeTruthy();
    await fireEvent.press(screen.getByTestId('tab-Analytics'));
    expect(await screen.findByText('Efficiency comparison')).toBeTruthy();
  });

  it('abre a sessão de recarga pelo atalho Charge e volta', async () => {
    await open();
    await fireEvent.press(screen.getByLabelText('Charge'));
    expect(screen.getByText('Charging Session')).toBeTruthy();
    await fireEvent.press(screen.getByLabelText('Go back'));
    expect(screen.getByText('Estimated range')).toBeTruthy();
  });

  it('filtra estações por potência', async () => {
    await open();
    await fireEvent.press(screen.getByTestId('tab-Stations'));
    expect(await screen.findByText('Campo Grande Green')).toBeTruthy();
    await fireEvent.press(screen.getByText('Fast ≥ 150 kW'));
    expect(screen.queryByText('Campo Grande Green')).toBeNull();
    expect(screen.getByText('Saldanha Fast Hub')).toBeTruthy();
  });

  it('Analytics muda o conteúdo ao trocar o período', async () => {
    await open();
    await fireEvent.press(screen.getByTestId('tab-Analytics'));
    expect((await screen.findAllByText(/vs\. last month/)).length).toBeGreaterThan(0);
    await fireEvent.press(screen.getByText('Year'));
    expect((await screen.findAllByText(/vs\. last year/)).length).toBeGreaterThan(0);
  });

  it('Profile abre telas internas', async () => {
    await open();
    await fireEvent.press(screen.getByTestId('tab-Profile'));
    await fireEvent.press(screen.getByText('Notifications'));
    expect(screen.getByText('Charging updates')).toBeTruthy();
  });
});
