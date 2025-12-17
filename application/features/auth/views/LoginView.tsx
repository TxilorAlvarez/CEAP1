'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { Mail, Lock, LogIn, Github } from 'lucide-react';
import { FcGoogle } from 'react-icons/fc';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Button, Input, Card, Alert } from '@/shared/components/ui';
import { LoginFormData, loginSchema } from '../models/LoginModel';
import { useLoginViewModel } from '../viewmodels/useLoginViewModel';
import { useTheme } from '@/hooks/useTheme';

export const LoginView = () => {
  const router = useRouter();
  const theme = useTheme();
  const { isLoading, error, success, login, clearMessages } = useLoginViewModel();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      rememberMe: false,
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    const response = await login(data);
    if (response.success && response.user) {
      // Redirect based on user role
      const roleRoutes = {
        admin: '/panel/admin',
        instructor: '/panel/instructor',
        asesor: '/panel/asesor',
        alumno: '/panel/alumno',
      };
      
      setTimeout(() => {
        router.push(roleRoutes[response.user!.role]);
      }, 1500);
    }
  };

  const handleSocialLogin = (provider: string) => {
    console.log(`Login with ${provider}`);
    // Mock social login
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
              Bienvenido de nuevo
            </h1>
            <p className="text-[var(--text-secondary)]">
              Inicia sesión en tu cuenta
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
              transition={{ delay: 0.4 }}
            >
              <Input
                {...register('password')}
                type="password"
                label="Contraseña"
                placeholder="••••••••"
                error={errors.password?.message}
                icon={<Lock size={20} />}
                autoComplete="current-password"
              />
            </motion.div>

            {/* Remember me & Forgot password */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex items-center justify-between"
            >
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  {...register('rememberMe')}
                  className="w-4 h-4 rounded border-[var(--input-border)] text-[var(--auth-primary)] focus:ring-[var(--auth-primary)]"
                />
                <span className="text-sm text-[var(--text-secondary)]">
                  Recuérdame
                </span>
              </label>

              <Link
                href="/autenticacion/olvide-contrasena"
                className="text-sm text-[var(--auth-primary)] hover:text-[var(--auth-primary-dark)] transition-colors"
              >
                ¿Olvidaste tu contraseña?
              </Link>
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
                    <LogIn size={20} />
                    Iniciar sesión
                  </span>
                )}
              </Button>
            </motion.div>
          </form>

          {/* Divider */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="relative my-8"
          >
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[var(--input-border)]"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-[var(--card-bg)] text-[var(--text-muted)]">
                O continúa con
              </span>
            </div>
          </motion.div>

          {/* Social login buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="grid grid-cols-2 gap-4"
          >
            <Button
              type="button"
              variant="outline"
              onClick={() => handleSocialLogin('google')}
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
              onClick={() => handleSocialLogin('github')}
              disabled={isLoading}
            >
              <span className="flex items-center justify-center gap-2">
                <Github size={20} />
                GitHub
              </span>
            </Button>
          </motion.div>

          {/* Sign up link */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="mt-8 text-center"
          >
            <p className="text-sm text-[var(--text-secondary)]">
              ¿No tienes una cuenta?{' '}
              <Link
                href="/autenticacion/registro"
                className="text-[var(--auth-primary)] hover:text-[var(--auth-primary-dark)] font-medium transition-colors"
              >
                Regístrate aquí
              </Link>
            </p>
          </motion.div>
        </Card>

        {/* Demo credentials */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-6 p-4 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20"
        >
          <p className="text-sm text-white text-center font-medium mb-3">
            💡 Credenciales de prueba
          </p>
          <div className="space-y-2 text-xs text-white/90">
            <div className="grid grid-cols-2 gap-2">
              <div className="text-right font-medium">Admin:</div>
              <div>admin@ceapi.com / Admin123</div>
              <div className="text-right font-medium">Instructor:</div>
              <div>instructor@ceapi.com / Instructor123</div>
              <div className="text-right font-medium">Asesor:</div>
              <div>asesor@ceapi.com / Asesor123</div>
              <div className="text-right font-medium">Alumno:</div>
              <div>alumno@ceapi.com / Alumno123</div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

