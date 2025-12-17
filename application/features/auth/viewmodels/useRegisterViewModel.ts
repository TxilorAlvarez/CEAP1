import { useState } from 'react';
import { RegisterFormData, RegisterResponse } from '../models/RegisterModel';

export const useRegisterViewModel = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const register = async (data: RegisterFormData): Promise<RegisterResponse> => {
    setIsLoading(true);
    setError(null);
    setSuccess(null);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Mock validation - check if email already exists
      if (data.email === 'existing@ceapi.com') {
        throw new Error('Este correo electrónico ya está registrado');
      }

      const response: RegisterResponse = {
        success: true,
        message: 'Registro exitoso. Por favor, verifica tu correo electrónico.',
        user: {
          id: Math.random().toString(36).substr(2, 9),
          name: data.name,
          email: data.email,
        },
      };

      setSuccess(response.message);
      return response;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error al registrar usuario';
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
    register,
    clearMessages,
  };
};

