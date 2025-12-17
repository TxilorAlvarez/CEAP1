import { useState } from 'react';
import { LoginFormData, LoginResponse } from '../models/LoginModel';

export const useLoginViewModel = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const login = async (data: LoginFormData): Promise<LoginResponse> => {
    setIsLoading(true);
    setError(null);
    setSuccess(null);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Mock users with different roles
      const mockUsers = [
        {
          email: 'admin@ceapi.com',
          password: 'Admin123',
          user: {
            id: '1',
            name: 'Carlos Administrador',
            email: 'admin@ceapi.com',
            role: 'admin' as const,
          },
        },
        {
          email: 'instructor@ceapi.com',
          password: 'Instructor123',
          user: {
            id: '2',
            name: 'María Instructor',
            email: 'instructor@ceapi.com',
            role: 'instructor' as const,
          },
        },
        {
          email: 'asesor@ceapi.com',
          password: 'Asesor123',
          user: {
            id: '3',
            name: 'Juan Asesor',
            email: 'asesor@ceapi.com',
            role: 'asesor' as const,
          },
        },
        {
          email: 'alumno@ceapi.com',
          password: 'Alumno123',
          user: {
            id: '4',
            name: 'Ana Estudiante',
            email: 'alumno@ceapi.com',
            role: 'alumno' as const,
          },
        },
      ];

      const foundUser = mockUsers.find(
        (u) => u.email === data.email && u.password === data.password
      );

      if (foundUser) {
        const response: LoginResponse = {
          success: true,
          message: 'Inicio de sesión exitoso',
          token: 'mock-jwt-token-12345',
          user: foundUser.user,
        };

        setSuccess(response.message);
        
        // Store token and user in localStorage (mock)
        if (typeof window !== 'undefined') {
          localStorage.setItem('authToken', response.token!);
          localStorage.setItem('user', JSON.stringify(response.user));
        }

        return response;
      } else {
        throw new Error('Credenciales inválidas');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error al iniciar sesión';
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
    login,
    clearMessages,
  };
};

