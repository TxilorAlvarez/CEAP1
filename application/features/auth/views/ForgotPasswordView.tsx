'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { Mail, ArrowLeft, Send } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Button, Input, Card, Alert } from '@/shared/components/ui';
import { ForgotPasswordFormData, forgotPasswordSchema } from '../models/ForgotPasswordModel';
import { useForgotPasswordViewModel } from '../viewmodels/useForgotPasswordViewModel';
import { useState } from 'react';
import { useTheme } from '@/hooks/useTheme';

export const ForgotPasswordView = () => {
  const theme = useTheme();
  const { isLoading, error, success, sendResetEmail, clearMessages } = useForgotPasswordViewModel();
  const [emailSent, setEmailSent] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = async (data: ForgotPasswordFormData) => {
    const response = await sendResetEmail(data);
    if (response.success) {
      setEmailSent(true);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-[var(--gradient-start)] via-[var(--gradient-middle)] to-[var(--gradient-end)]">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <Card>
          {/* Back button */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-6"
          >
            <Link
              href="/autenticacion/iniciar-sesion"
              className="inline-flex items-center gap-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            >
              <ArrowLeft size={20} />
              <span>Volver al inicio de sesión</span>
            </Link>
          </motion.div>

          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15 }}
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
              <Mail className="text-white" size={32} />
            </div>
            <h1 className="text-3xl font-bold text-[var(--text-primary)] mb-2">
              ¿Olvidaste tu contraseña?
            </h1>
            <p className="text-[var(--text-secondary)]">
              {emailSent
                ? '¡Revisa tu correo electrónico!'
                : 'No te preocupes, te ayudaremos a recuperarla'}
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

          {!emailSent ? (
            <>
              {/* Instructions */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800"
              >
                <p className="text-sm text-blue-800 dark:text-blue-300">
                  Ingresa tu correo electrónico y te enviaremos un enlace para restablecer tu contraseña.
                </p>
              </motion.div>

              {/* Form */}
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <Input
                    {...register('email')}
                    type="email"
                    label="Correo electrónico"
                    placeholder="tu@email.com"
                    error={errors.email?.message}
                    icon={<Mail size={20} />}
                    autoComplete="email"
                    autoFocus
                  />
                </motion.div>

                {/* Submit button */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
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
                        <Send size={20} />
                        Enviar enlace de recuperación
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
              {/* Success message */}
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
                  Hemos enviado un enlace de recuperación a tu correo electrónico. 
                  Por favor, revisa tu bandeja de entrada y sigue las instrucciones.
                </p>
              </div>

              {/* Additional info */}
              <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <p className="text-sm text-[var(--text-secondary)] mb-2">
                  💡 <strong>No recibiste el correo?</strong>
                </p>
                <ul className="text-xs text-[var(--text-muted)] space-y-1 ml-6 list-disc">
                  <li>Revisa tu carpeta de spam o correo no deseado</li>
                  <li>Verifica que ingresaste el correo correcto</li>
                  <li>Espera unos minutos, puede tardar en llegar</li>
                </ul>
              </div>

              {/* Resend button */}
              <Button
                type="button"
                variant="outline"
                fullWidth
                onClick={() => {
                  setEmailSent(false);
                  clearMessages();
                }}
              >
                Intentar con otro correo
              </Button>
            </motion.div>
          )}

          {/* Help text */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-8 text-center"
          >
            <p className="text-sm text-[var(--text-secondary)]">
              ¿Necesitas ayuda?{' '}
              <Link
                href="/soporte"
                className="text-[var(--auth-primary)] hover:text-[var(--auth-primary-dark)] font-medium transition-colors"
              >
                Contacta a soporte
              </Link>
            </p>
          </motion.div>
        </Card>

        {/* Test credentials reminder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-6 p-4 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20"
        >
          <p className="text-sm text-white text-center font-medium mb-2">
            💡 Correos de prueba
          </p>
          <p className="text-xs text-white/90 text-center">
            admin@ceapi.com | user@ceapi.com | test@ceapi.com
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
};

