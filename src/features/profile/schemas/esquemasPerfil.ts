import { z } from 'zod';

export const esquemaEditarPerfil = z.object({
  name: z.string().trim().min(2, 'validation.nameMin'),
  email: z.string().trim().email('validation.emailInvalid'),
});

export const esquemaVeiculo = z.object({
  name: z.string().trim().min(2, 'validation.nameMin').max(24, 'validation.nameMax'),
  plate: z.string().trim().min(4, 'validation.plateRequired'),
});

// Zod é a fonte da verdade da validação; o tipo do formulário é inferido do schema.
export const esquemaPin = z
  .object({
    pin: z.string().regex(/^\d{4,6}$/, 'validation.pinFormat'),
    confirm: z.string(),
  })
  .refine(d => d.pin === d.confirm, { message: 'validation.pinMismatch', path: ['confirm'] });

export type FormularioEditarPerfil = z.infer<typeof esquemaEditarPerfil>;
export type FormularioVeiculo = z.infer<typeof esquemaVeiculo>;
export type FormularioPin = z.infer<typeof esquemaPin>;
