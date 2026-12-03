import { z } from 'zod';

export const editProfileSchema = z.object({
  name: z.string().trim().min(2, 'validation.nameMin'),
  email: z.string().trim().email('validation.emailInvalid'),
});

export const vehicleSchema = z.object({
  name: z.string().trim().min(2, 'validation.nameMin').max(24, 'validation.nameMax'),
  plate: z.string().trim().min(4, 'validation.plateRequired'),
});

// Zod é a fonte da verdade da validação; o tipo do formulário é inferido do schema.
export const pinSchema = z
  .object({
    pin: z.string().regex(/^\d{4,6}$/, 'validation.pinFormat'),
    confirm: z.string(),
  })
  .refine(d => d.pin === d.confirm, { message: 'validation.pinMismatch', path: ['confirm'] });

export type EditProfileForm = z.infer<typeof editProfileSchema>;
export type VehicleForm = z.infer<typeof vehicleSchema>;
export type PinForm = z.infer<typeof pinSchema>;
