import { z } from 'zod';

// As mensagens são chaves de tradução (shared/i18n): a tela as traduz ao exibir, então trocar o idioma atualiza os erros.

const email = z.string().trim().min(1, 'validation.emailRequired').email('validation.emailInvalid');

export const loginSchema = z.object({
  email,
  password: z.string().min(1, 'validation.passwordRequired'),
});

export const registerSchema = z
  .object({
    fullName: z.string().trim().min(2, 'validation.fullNameRequired'),
    email,
    password: z.string().min(8, 'validation.passwordMin'),
    confirmPassword: z.string().min(1, 'validation.confirmRequired'),
    acceptTerms: z.boolean().refine(v => v, 'validation.termsRequired'),
  })
  .refine(d => d.password === d.confirmPassword, { message: 'validation.passwordsMismatch', path: ['confirmPassword'] });

export const forgotSchema = z.object({ email });

export type LoginForm = z.infer<typeof loginSchema>;
export type RegisterForm = z.infer<typeof registerSchema>;
export type ForgotForm = z.infer<typeof forgotSchema>;
