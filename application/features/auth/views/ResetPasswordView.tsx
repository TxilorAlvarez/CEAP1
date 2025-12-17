'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { Lock, CheckCircle, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Button, Input, Card, Alert } from '@/shared/components/ui';
import { ResetPasswordFormData, resetPasswordSchema } from '../models/ResetPasswordModel';
import { useResetPasswordViewModel } from '../viewmodels/useResetPasswordViewModel';
import { useState, useEffect } from 'react';
import { useTheme } from '@/hooks/useTheme';

interface ResetPasswordViewProps {
  token: string;
}

export const ResetPasswordView = ({ token }: ResetPasswordViewProps) => {
  const router = useRouter();
  const theme = useTheme();
  
  const { isLoading, error, success, resetPassword, clearMessages } = useResetPasswordViewModel();
  const [passwordReset, setPasswordReset] = useState(false);
  const [invalidToken, setInvalidToken] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
  });

  const password = watch('password', '');

  useEffect(() => {
    // Validate token on mount
    if (!token || token.length < 10) {
      setInvalidToken(true);
    }
  }, [token]);

  const onSubmit = async (data: ResetPasswordFormData) => {
    if (!token) return;
    
    const response = await resetPassword(data, token);
    if (response.success) {
      setPasswordReset(true);
      setTimeout(() => {
        router.push('/autenticacion/iniciar-sesion');
      }, 3000);
    }
  };

  // Password strength indicator
  const getPasswordStrength = (pass: string) => {
    let strength = 0;
    if (pass.length >= 8) strength++;
    if (/[A-Z]/.test(pass)) strength++;
    if (/[a-z]/.test(pass)) strength++;
    if (/[0-9]/.test(pass)) strength++;
    if (/[^A-Za-z0-9]/.test(pass)) strength++;
    return strength;
  };

  const passwordStrength = getPasswordStrength(password);
  const strengthLabels = ['Muy débil', 'Débil', 'Regular', 'Buena', 'Excelente'];
  const strengthColors = ['bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-green-500', 'bg-emerald-500'];

  if (invalidToken) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-[var(--gradient-start)] via-[var(--gradient-middle)] to-[var(--gradient-end)]">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <Card>
            <div className="text-center">
              <div className="mx-auto w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mb-4">
                <svg
                  className="w-8 h-8 text-red-600 dark:text-red-400"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M6 18L18 6M6 6l12 12"></path>
                </svg>
              </div>
              <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-2">
                Enlace inválido o expirado
              </h1>
              <p className="text-[var(--text-secondary)] mb-6">
                Este enlace de recuperación no es válido o ha expirado.
              </p>
              <Link href="/autenticacion/olvide-contrasena">
                <Button variant="primary" fullWidth>
                  Solicitar nuevo enlace
                </Button>
              </Link>
            </div>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-[var(--gradient-start)] via-[var(--gradient-middle)] to-[var(--gradient-end)]">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <Card>
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="flex justify-center mb-6"
          >
            <Image
              src={theme.logo}
              alt={theme.displayName}
              width={180}
              height={72}
              priority
              className="object-contain"
            />
          </motion.div>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-center mb-8"
          >
            <div className="mx-auto w-16 h-16 bg-gradient-to-br from-[var(--auth-primary)] to-[var(--auth-secondary)] rounded-full flex items-center justify-center mb-4">
              <Lock className="text-white" size={32} />
            </div>
            <h1 className="text-3xl font-bold text-[var(--text-primary)] mb-2">
              {passwordReset ? '¡Contraseña actualizada!' : 'Nueva contraseña'}
            </h1>
            <p className="text-[var(--text-secondary)]">
              {passwordReset
                ? 'Tu contraseña ha sido actualizada exitosamente'
                : 'Crea una contraseña segura para tu cuenta'}
            </p>
          </motion.div>

          {/* Alerts */}
          {error && (
            <div className="mb-6">
              <Alert type="error" message={error} onClose={clearMessages} />
            </div>
          )}
          {success && (
            <div className="mb-6">
              <Alert type="success" message={success} onClose={clearMessages} />
            </div>
          )}

          {!passwordReset ? (
            <>
              {/* Security tips */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800"
              >
                <p className="text-sm text-blue-800 dark:text-blue-300 mb-2">
                  <strong>🔒 Consejos de seguridad:</strong>
                </p>
                <ul className="text-xs text-blue-700 dark:text-blue-400 space-y-1 ml-4 list-disc">
                  <li>Usa al menos 8 caracteres</li>
                  <li>Incluye mayúsculas, minúsculas y números</li>
                  <li>Considera agregar caracteres especiales</li>
                </ul>
              </motion.div>

              {/* Form */}
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <Input
                    {...register('password')}
                    type="password"
                    label="Nueva contraseña"
                    placeholder="••••••••"
                    error={errors.password?.message}
                    icon={<Lock size={20} />}
                    autoComplete="new-password"
                    autoFocus
                  />
                  
                  {/* Password strength indicator */}
                  {password.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="mt-2"
                    >
                      <div className="flex items-center gap-2 mb-1">
                        {[...Array(5)].map((_, index) => (
                          <div
                            key={index}
                            className={`h-1.5 flex-1 rounded-full transition-colors ${
                              index < passwordStrength
                                ? strengthColors[passwordStrength - 1]
                                : 'bg-gray-200 dark:bg-gray-700'
                            }`}
                          />
                        ))}
                      </div>
                      <p className="text-xs text-[var(--text-muted)]">
                        Seguridad: <span className="font-medium">{strengthLabels[passwordStrength - 1] || 'Muy débil'}</span>
                      </p>
                    </motion.div>
                  )}
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <Input
                    {...register('confirmPassword')}
                    type="password"
                    label="Confirmar nueva contraseña"
                    placeholder="••••••••"
                    error={errors.confirmPassword?.message}
                    icon={<Lock size={20} />}
                    autoComplete="new-password"
                  />
                </motion.div>

                {/* Submit button */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                >
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    fullWidth
                    isLoading={isLoading}
                  >
                    {!isLoading && (
                      <span className="flex items-center justify-center gap-2">
                        <CheckCircle size={20} />
                        Actualizar contraseña
                      </span>
                    )}
                  </Button>
                </motion.div>
              </form>
            </>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="space-y-6"
            >
              {/* Success animation */}
              <div className="text-center">
                <div className="mx-auto w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-4">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.4, type: 'spring', stiffness: 200 }}
                  >
                    <svg
                      className="w-10 h-10 text-green-600 dark:text-green-400"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path d="M5 13l4 4L19 7"></path>
                    </svg>
                  </motion.div>
                </div>
                <p className="text-[var(--text-secondary)] mb-6">
                  Ya puedes iniciar sesión con tu nueva contraseña.
                  Serás redirigido automáticamente...
                </p>
              </div>

              {/* Login button */}
              <Link href="/autenticacion/iniciar-sesion">
                <Button variant="primary" fullWidth>
                  <span className="flex items-center justify-center gap-2">
                    Ir a iniciar sesión
                    <ArrowRight size={20} />
                  </span>
                </Button>
              </Link>
            </motion.div>
          )}
        </Card>
      </motion.div>
    </div>
  );
};

