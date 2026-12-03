import { z } from 'zod';

export const editProfileSchema = z.object({ name: z.string().trim().min(2, 'At least 2 characters'), email: z.string().trim().email('Enter a valid email') });

export const vehicleSchema = z.object({ name: z.string().trim().min(2, 'At least 2 characters').max(24, 'Max 24 characters'), plate: z.string().trim().min(4, 'Enter the plate') });

// Zod é a fonte da verdade da validação; o tipo do formulário é inferido do schema.
export const pinSchema = z.object({
  pin: z.string().regex(/^\d{4,6}$/, 'Use 4 to 6 digits'),
  confirm: z.string(),
}).refine((d) => d.pin === d.confirm, { message: 'PINs do not match', path: ['confirm'] });

export type EditProfileForm = z.infer<typeof editProfileSchema>;
export type VehicleForm = z.infer<typeof vehicleSchema>;
export type PinForm = z.infer<typeof pinSchema>;
