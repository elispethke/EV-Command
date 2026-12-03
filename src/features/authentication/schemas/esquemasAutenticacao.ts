import { z } from 'zod';

// As mensagens são chaves de tradução (shared/i18n): a tela as traduz ao exibir, então trocar o idioma atualiza os erros.

const email = z.string().trim().min(1, 'validation.emailRequired').email('validation.emailInvalid');

export const esquemaLogin = z.object({
  email,
  password: z.string().min(1, 'validation.passwordRequired'),
});

export const esquemaCadastro = z
  .object({
    fullName: z.string().trim().min(2, 'validation.fullNameRequired'),
    email,
    password: z.string().min(8, 'validation.passwordMin'),
    confirmPassword: z.string().min(1, 'validation.confirmRequired'),
    acceptTerms: z.boolean().refine(v => v, 'validation.termsRequired'),
  })
  .refine(d => d.password === d.confirmPassword, { message: 'validation.passwordsMismatch', path: ['confirmPassword'] });

export const esquemaEsqueciSenha = z.object({ email });

export type FormularioLogin = z.infer<typeof esquemaLogin>;
export type FormularioCadastro = z.infer<typeof esquemaCadastro>;
export type FormularioEsqueciSenha = z.infer<typeof esquemaEsqueciSenha>;
