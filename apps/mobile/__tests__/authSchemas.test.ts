import { forgotSchema, loginSchema, registerSchema } from '@/features/authentication/schemas/authSchemas';

const valid = { fullName: 'Elis Demo', email: 'elis@example.com', password: 'secret123', confirmPassword: 'secret123', acceptTerms: true };

describe('schemas de autenticação', () => {
  it('cadastro válido', () => {
    expect(registerSchema.safeParse(valid).success).toBe(true);
  });
  it('cadastro com e-mail inválido', () => {
    const r = registerSchema.safeParse({ ...valid, email: 'nao-e-email' });
    expect(r.success).toBe(false);
  });
  it('senhas diferentes apontam o campo de confirmação', () => {
    const r = registerSchema.safeParse({ ...valid, confirmPassword: 'outra-senha' });
    expect(r.success).toBe(false);
    if (!r.success) expect(r.error.issues[0].path).toEqual(['confirmPassword']);
  });
  it('senha curta (< 8) e termos não aceitos são rejeitados', () => {
    expect(registerSchema.safeParse({ ...valid, password: '1234567', confirmPassword: '1234567' }).success).toBe(false);
    expect(registerSchema.safeParse({ ...valid, acceptTerms: false }).success).toBe(false);
  });
  it('login e recuperação exigem e-mail válido', () => {
    expect(loginSchema.safeParse({ email: '', password: 'x' }).success).toBe(false);
    expect(loginSchema.safeParse({ email: 'a@b.co', password: 'x' }).success).toBe(true);
    expect(forgotSchema.safeParse({ email: 'ruim' }).success).toBe(false);
  });
});
