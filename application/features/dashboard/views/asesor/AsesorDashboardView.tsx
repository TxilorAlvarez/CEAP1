'use client';

import { Users, Calendar, DollarSign, TrendingUp, UserPlus, Clock, CheckCircle } from 'lucide-react';
import { StatCard } from '@/shared/components/dashboard';
import { mockStudents, mockAppointments, mockPayments } from '../../data/mockData';
import { motion } from 'framer-motion';

export const AsesorDashboardView = () => {
  const asesorId = '3'; // Current asesor ID from auth
  
  const myStudents = mockStudents.filter((s) => s.asesorId === asesorId);
  const activeStudents = myStudents.filter((s) => s.status === 'active');
  const recentStudents = myStudents.slice(0, 6);
  
  const pendingPayments = mockPayments.filter((p) => p.status === 'pending');
  const todayAppointments = mockAppointments.filter(
    (apt) => apt.date === new Date().toISOString().split('T')[0]
  );

  const monthlyStats = {
    newStudents: 8,
    completedPayments: 15,
    scheduledClasses: 32,
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-[var(--text-primary)] mb-2">
          Dashboard Asesor
        </h1>
        <p className="text-[var(--text-secondary)]">
          Gestiona tus alumnos y procesos administrativos
        </p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Alumnos Activos"
          value={activeStudents.length}
          icon={<Users size={24} />}
          trend={{ value: 15, isPositive: true }}
          color="blue"
        />
        <StatCard
          title="Clases Agendadas"
          value={monthlyStats.scheduledClasses}
          icon={<Calendar size={24} />}
          color="purple"
        />
        <StatCard
          title="Pagos Pendientes"
          value={pendingPayments.length}
          icon={<DollarSign size={24} />}
          color="orange"
        />
        <StatCard
          title="Nuevos Este Mes"
          value={monthlyStats.newStudents}
          icon={<UserPlus size={24} />}
          trend={{ value: 20, isPositive: true }}
          color="green"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Students List - Takes 2 columns */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-[var(--text-primary)]">
              Mis Alumnos
            </h2>
            <button className="px-4 py-2 bg-gradient-to-r from-[var(--auth-primary)] to-[var(--auth-secondary)] text-white rounded-lg hover:opacity-90 transition-opacity text-sm font-medium">
              + Registrar Alumno
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recentStudents.map((student, index) => (
              <motion.div
                key={student.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-[var(--auth-primary)] transition-colors cursor-pointer"
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-[var(--auth-primary)] to-[var(--auth-secondary)] rounded-full flex items-center justify-center text-white font-bold">
                    {student.name.split(' ')[0][0]}{student.name.split(' ')[1][0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-[var(--text-primary)] truncate">{student.name}</p>
                    <p className="text-xs text-[var(--text-muted)]">{student.phone}</p>
                  </div>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    student.status === 'active'
                      ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400'
                      : student.status === 'completed'
                      ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                  }`}>
                    {student.status === 'active' ? 'Activo' : student.status === 'completed' ? 'Completado' : 'Inactivo'}
                  </span>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[var(--text-muted)]">Progreso</span>
                    <span className="font-medium text-[var(--text-primary)]">{student.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5">
                    <div
                      className="bg-gradient-to-r from-[var(--auth-primary)] to-[var(--auth-secondary)] h-1.5 rounded-full transition-all"
                      style={{ width: `${student.progress}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                    <span>{student.practicalHours}h prácticas</span>
                    <span>{student.theoreticalHours}h teóricas</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Quick Actions Sidebar */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-6"
        >
          {/* Quick Actions */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
            <h2 className="text-xl font-bold text-[var(--text-primary)] mb-4">
              Acciones Rápidas
            </h2>
            <div className="space-y-3">
              <button className="w-full p-4 rounded-lg bg-gradient-to-r from-[var(--auth-primary)] to-[var(--auth-secondary)] text-white hover:opacity-90 transition-opacity flex items-center gap-3">
                <UserPlus size={20} />
                <span className="font-medium">Registrar Alumno</span>
              </button>
              <button className="w-full p-4 rounded-lg bg-gradient-to-r from-green-500 to-green-600 text-white hover:opacity-90 transition-opacity flex items-center gap-3">
                <Calendar size={20} />
                <span className="font-medium">Agendar Clase</span>
              </button>
              <button className="w-full p-4 rounded-lg bg-gradient-to-r from-purple-500 to-purple-600 text-white hover:opacity-90 transition-opacity flex items-center gap-3">
                <DollarSign size={20} />
                <span className="font-medium">Registrar Pago</span>
              </button>
            </div>
          </div>

          {/* Today's Summary */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
            <h2 className="text-xl font-bold text-[var(--text-primary)] mb-4">
              Resumen de Hoy
            </h2>
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20">
                <div className="p-2 bg-blue-600 rounded-lg">
                  <Calendar size={16} className="text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-[var(--text-primary)]">Clases</p>
                  <p className="text-2xl font-bold text-blue-600">{todayAppointments.length}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-orange-50 dark:bg-orange-900/20">
                <div className="p-2 bg-orange-600 rounded-lg">
                  <DollarSign size={16} className="text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-[var(--text-primary)]">Pagos Pend.</p>
                  <p className="text-2xl font-bold text-orange-600">{pendingPayments.length}</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Pending Payments & Schedule */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pending Payments */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-[var(--text-primary)]">
              Pagos Pendientes
            </h2>
            <span className="px-3 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 rounded-full text-sm font-medium">
              {pendingPayments.length}
            </span>
          </div>
          <div className="space-y-3">
            {pendingPayments.map((payment) => (
              <div
                key={payment.id}
                className="p-4 rounded-lg bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800"
              >
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="font-medium text-[var(--text-primary)]">{payment.studentName}</p>
                    <p className="text-sm text-[var(--text-muted)]">{payment.concept}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-orange-600">€{payment.amount}</p>
                    <p className="text-xs text-[var(--text-muted)]">{new Date(payment.date).toLocaleDateString('es-ES')}</p>
                  </div>
                </div>
                <button className="w-full mt-2 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors text-sm font-medium">
                  Registrar Pago
                </button>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700"
        >
          <h2 className="text-xl font-bold text-[var(--text-primary)] mb-6">
            Actividad Reciente
          </h2>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
                <CheckCircle size={16} className="text-green-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-[var(--text-primary)]">
                  Pago registrado
                </p>
                <p className="text-xs text-[var(--text-muted)]">
                  Ana García López - €200
                </p>
                <p className="text-xs text-[var(--text-muted)]">Hace 2 horas</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                <Calendar size={16} className="text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-[var(--text-primary)]">
                  Clase agendada
                </p>
                <p className="text-xs text-[var(--text-muted)]">
                  Carlos Ruiz - 10 Dic 11:00
                </p>
                <p className="text-xs text-[var(--text-muted)]">Hace 3 horas</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                <UserPlus size={16} className="text-purple-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-[var(--text-primary)]">
                  Nuevo alumno registrado
                </p>
                <p className="text-xs text-[var(--text-muted)]">
                  Laura Fernández Pérez
                </p>
                <p className="text-xs text-[var(--text-muted)]">Hace 1 día</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

