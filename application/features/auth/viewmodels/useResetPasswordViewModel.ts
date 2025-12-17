import { useState } from 'react';
import { ResetPasswordFormData, ResetPasswordResponse } from '../models/ResetPasswordModel';

export const useResetPasswordViewModel = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const resetPassword = async (
    data: ResetPasswordFormData,
    token: string
  ): Promise<ResetPasswordResponse> => {
    setIsLoading(true);
    setError(null);
    setSuccess(null);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Mock token validation
      if (!token || token.length < 10) {
        throw new Error('Token de recuperación inválido o expirado');
      }

      const response: ResetPasswordResponse = {
        success: true,
        message: 'Contraseña actualizada exitosamente. Ahora puedes iniciar sesión.',
      };

      setSuccess(response.message);
      return response;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error al restablecer contraseña';
      setError(errorMessage);
      return {
        success: false,
        message: errorMessage,
      };
    } finally {
      setIsLoading(false);
    }
  };

  const clearMessages = () => {
    setError(null);
    setSuccess(null);
  };

  return {
    isLoading,
    error,
    success,
    resetPassword,
    clearMessages,
  };
};

