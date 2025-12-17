import { z } from 'zod';

export const forgotPasswordSchema = z.object({
  email: z.string().email('Correo electrónico inválido'),
});

export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;

export interface ForgotPasswordResponse {
  success: boolean;
  message: string;
}

