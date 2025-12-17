'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { Mail, Lock, User, UserPlus, Github } from 'lucide-react';
import { FcGoogle } from 'react-icons/fc';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Button, Input, Card, Alert } from '@/shared/components/ui';
import { RegisterFormData, registerSchema } from '../models/RegisterModel';
import { useRegisterViewModel } from '../viewmodels/useRegisterViewModel';
import { useTheme } from '@/hooks/useTheme';

export const RegisterView = () => {
  const router = useRouter();
  const theme = useTheme();
  const { isLoading, error, success, register: registerUser, clearMessages } = useRegisterViewModel();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterFormData) => {
    const response = await registerUser(data);
    if (response.success) {
      setTimeout(() => {
        router.push('/autenticacion/iniciar-sesion');
      }, 2000);
    }
  };

  const handleSocialRegister = (provider: string) => {
    console.log(`Register with ${provider}`);
    // Mock social register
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
              width={200}
              height={80}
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
            <h1 className="text-3xl font-bold text-[var(--text-primary)] mb-2">
              Crea tu cuenta
            </h1>
            <p className="text-[var(--text-secondary)]">
              Únete a {theme.displayName} y comienza tu aprendizaje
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

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Input
                {...register('name')}
                type="text"
                label="Nombre completo"
                placeholder="Juan Pérez"
                error={errors.name?.message}
                icon={<User size={20} />}
                autoComplete="name"
              />
            </motion.div>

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
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Input
                {...register('password')}
                type="password"
                label="Contraseña"
                placeholder="••••••••"
                error={errors.password?.message}
                icon={<Lock size={20} />}
                autoComplete="new-password"
                helperText="Mínimo 8 caracteres, una mayúscula, una minúscula y un número"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
            >
              <Input
                {...register('confirmPassword')}
                type="password"
                label="Confirmar contraseña"
                placeholder="••••••••"
                error={errors.confirmPassword?.message}
                icon={<Lock size={20} />}
                autoComplete="new-password"
              />
            </motion.div>

            {/* Terms and conditions */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              <label className="flex items-start gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  {...register('acceptTerms')}
                  className="w-4 h-4 mt-1 rounded border-[var(--input-border)] text-[var(--auth-primary)] focus:ring-[var(--auth-primary)]"
                />
                <span className="text-sm text-[var(--text-secondary)]">
                  Acepto los{' '}
                  <Link
                    href="/terminos"
                    className="text-[var(--auth-primary)] hover:text-[var(--auth-primary-dark)] transition-colors"
                  >
                    términos y condiciones
                  </Link>
                  {' '}y la{' '}
                  <Link
                    href="/privacidad"
                    className="text-[var(--auth-primary)] hover:text-[var(--auth-primary-dark)] transition-colors"
                  >
                    política de privacidad
                  </Link>
                </span>
              </label>
              {errors.acceptTerms && (
                <p className="mt-1 text-sm text-[var(--auth-error)]">
                  {errors.acceptTerms.message}
                </p>
              )}
            </motion.div>

            {/* Submit button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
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
                    <UserPlus size={20} />
                    Crear cuenta
                  </span>
                )}
              </Button>
            </motion.div>
          </form>

          {/* Divider */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="relative my-8"
          >
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[var(--input-border)]"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-[var(--card-bg)] text-[var(--text-muted)]">
                O regístrate con
              </span>
            </div>
          </motion.div>

          {/* Social register buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="grid grid-cols-2 gap-4"
          >
            <Button
              type="button"
              variant="outline"
              onClick={() => handleSocialRegister('google')}
              disabled={isLoading}
            >
              <span className="flex items-center justify-center gap-2">
                <FcGoogle size={20} />
                Google
              </span>
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => handleSocialRegister('github')}
              disabled={isLoading}
            >
              <span className="flex items-center justify-center gap-2">
                <Github size={20} />
                GitHub
              </span>
            </Button>
          </motion.div>

          {/* Sign in link */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
            className="mt-8 text-center"
          >
            <p className="text-sm text-[var(--text-secondary)]">
              ¿Ya tienes una cuenta?{' '}
              <Link
                href="/autenticacion/iniciar-sesion"
                className="text-[var(--auth-primary)] hover:text-[var(--auth-primary-dark)] font-medium transition-colors"
              >
                Inicia sesión aquí
              </Link>
            </p>
          </motion.div>
        </Card>
      </motion.div>
    </div>
  );
};

