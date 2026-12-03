import { esquemaEsqueciSenha, esquemaLogin, esquemaCadastro } from '@/features/authentication/schemas/esquemasAutenticacao';

const valid = { fullName: 'Elis Demo', email: 'elis@example.com', password: 'secret123', confirmPassword: 'secret123', acceptTerms: true };

describe('schemas de autenticação', () => {
  it('cadastro válido', () => {
    expect(esquemaCadastro.safeParse(valid).success).toBe(true);
  });
  it('cadastro com e-mail inválido', () => {
    const r = esquemaCadastro.safeParse({ ...valid, email: 'nao-e-email' });
    expect(r.success).toBe(false);
  });
  it('senhas diferentes apontam o campo de confirmação', () => {
    const r = esquemaCadastro.safeParse({ ...valid, confirmPassword: 'outra-senha' });
    expect(r.success).toBe(false);
    if (!r.success) expect(r.error.issues[0].path).toEqual(['confirmPassword']);
  });
  it('senha curta (< 8) e termos não aceitos são rejeitados', () => {
    expect(esquemaCadastro.safeParse({ ...valid, password: '1234567', confirmPassword: '1234567' }).success).toBe(false);
    expect(esquemaCadastro.safeParse({ ...valid, acceptTerms: false }).success).toBe(false);
  });
  it('login e recuperação exigem e-mail válido', () => {
    expect(esquemaLogin.safeParse({ email: '', password: 'x' }).success).toBe(false);
    expect(esquemaLogin.safeParse({ email: 'a@b.co', password: 'x' }).success).toBe(true);
    expect(esquemaEsqueciSenha.safeParse({ email: 'ruim' }).success).toBe(false);
  });
});
