import { useState } from 'react';
import { ForgotPasswordFormData, ForgotPasswordResponse } from '../models/ForgotPasswordModel';

export const useForgotPasswordViewModel = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const sendResetEmail = async (data: ForgotPasswordFormData): Promise<ForgotPasswordResponse> => {
    setIsLoading(true);
    setError(null);
    setSuccess(null);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Mock validation - check if email exists
      const mockRegisteredEmails = ['admin@ceapi.com', 'user@ceapi.com', 'test@ceapi.com'];
      
      if (!mockRegisteredEmails.includes(data.email)) {
        throw new Error('No encontramos una cuenta con ese correo electrónico');
      }

      const response: ForgotPasswordResponse = {
        success: true,
        message: 'Se ha enviado un enlace de recuperación a tu correo electrónico',
      };

      setSuccess(response.message);
      return response;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error al enviar correo de recuperación';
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
    sendResetEmail,
    clearMessages,
  };
};

