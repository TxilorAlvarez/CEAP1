'use client';

import { Calendar, BookOpen, TrendingUp, DollarSign, Clock, GraduationCap, CheckCircle, AlertCircle } from 'lucide-react';
import { StatCard } from '@/shared/components/dashboard';
import { mockAppointments, mockPayments, mockStudents, mockInstructors } from '../../data/mockData';
import { motion } from 'framer-motion';

export const AlumnoDashboardView = () => {
  const studentId = '1'; // Current student ID from auth
  
  const student = mockStudents.find((s) => s.id === studentId);
  const myAppointments = mockAppointments.filter((apt) => apt.studentId === studentId);
  const upcomingAppointments = myAppointments.filter(
    (apt) => new Date(apt.date) >= new Date()
  ).slice(0, 4);
  
  const myPayments = mockPayments.filter((p) => p.studentId === studentId);
  const pendingPayments = myPayments.filter((p) => p.status === 'pending');
  
  const instructor = mockInstructors.find((i) => i.id === student?.instructorId);

  if (!student) return null;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-[var(--text-primary)] mb-2">
          Mi Panel de Alumno
        </h1>
        <p className="text-[var(--text-secondary)]">
          ¡Bienvenido {student.name.split(' ')[0]}! Sigue tu progreso y gestiona tus clases
        </p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Mi Progreso"
          value={`${student.progress}%`}
          icon={<TrendingUp size={24} />}
          trend={{ value: 12, isPositive: true }}
          color="blue"
        />
        <StatCard
          title="Horas Prácticas"
          value={`${student.practicalHours}h`}
          icon={<Clock size={24} />}
          color="green"
        />
        <StatCard
          title="Próximas Clases"
          value={upcomingAppointments.length}
          icon={<Calendar size={24} />}
          color="purple"
        />
        <StatCard
          title="Pagos Pendientes"
          value={pendingPayments.length}
          icon={<DollarSign size={24} />}
          color="orange"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Progress Card - Takes 2 columns */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl p-8 shadow-xl text-white"
        >
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold mb-2">Tu Progreso</h2>
              <p className="text-blue-100">Vas muy bien, ¡sigue así!</p>
            </div>
            <div className="p-3 bg-white/20 backdrop-blur rounded-lg">
              <TrendingUp size={32} />
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium">Progreso General</span>
              <span className="text-2xl font-bold">{student.progress}%</span>
            </div>
            <div className="w-full bg-white/20 rounded-full h-4">
              <div
                className="bg-white h-4 rounded-full transition-all shadow-lg"
                style={{ width: `${student.progress}%` }}
              />
            </div>
          </div>

          {/* Hours Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-white/10 backdrop-blur rounded-lg border border-white/20">
              <div className="flex items-center gap-2 mb-2">
                <BookOpen size={20} />
                <span className="text-sm">Horas Teóricas</span>
              </div>
              <p className="text-3xl font-bold">{student.theoreticalHours}h</p>
              <p className="text-xs text-blue-100 mt-1">De 30 horas requeridas</p>
            </div>
            <div className="p-4 bg-white/10 backdrop-blur rounded-lg border border-white/20">
              <div className="flex items-center gap-2 mb-2">
                <Clock size={20} />
                <span className="text-sm">Horas Prácticas</span>
              </div>
              <p className="text-3xl font-bold">{student.practicalHours}h</p>
              <p className="text-xs text-blue-100 mt-1">De 30 horas requeridas</p>
            </div>
          </div>

          {/* Milestones */}
          <div className="mt-6 pt-6 border-t border-white/20">
            <h3 className="font-semibold mb-3">Próximos Hitos</h3>
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <CheckCircle size={16} className="text-green-300" />
                <span className="text-sm">Completar 20 horas prácticas</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 border-2 border-white rounded-full" />
                <span className="text-sm">Realizar examen teórico</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 border-2 border-white rounded-full" />
                <span className="text-sm">Examen práctico final</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Instructor Card */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700"
        >
          <h2 className="text-xl font-bold text-[var(--text-primary)] mb-4">
            Mi Instructor
          </h2>
          {instructor && (
            <div className="text-center">
              <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-r from-[var(--auth-primary)] to-[var(--auth-secondary)] rounded-full flex items-center justify-center text-white text-3xl font-bold">
                {instructor.name.split(' ')[0][0]}{instructor.name.split(' ')[1]?.[0] || ''}
              </div>
              <h3 className="text-xl font-bold text-[var(--text-primary)] mb-1">
                {instructor.name}
              </h3>
              <p className="text-sm text-[var(--text-muted)] mb-4">
                Instructor Certificado
              </p>

              <div className="space-y-3 mb-4">
                <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <p className="text-xs text-[var(--text-muted)] mb-1">Experiencia</p>
                  <p className="font-bold text-[var(--text-primary)]">{instructor.totalHours}+ horas</p>
                </div>
                <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <p className="text-xs text-[var(--text-muted)] mb-1">Valoración</p>
                  <div className="flex items-center justify-center gap-1">
                    <span className="text-2xl">⭐</span>
                    <span className="font-bold text-[var(--text-primary)]">{instructor.rating}</span>
                  </div>
                </div>
                <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <p className="text-xs text-[var(--text-muted)] mb-1">Especialidades</p>
                  <div className="flex flex-wrap gap-1 justify-center mt-2">
                    {instructor.specialization.map((spec) => (
                      <span
                        key={spec}
                        className="px-2 py-1 bg-[var(--auth-primary)] text-white rounded text-xs"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <button className="w-full py-2 bg-gradient-to-r from-[var(--auth-primary)] to-[var(--auth-secondary)] text-white rounded-lg hover:opacity-90 transition-opacity text-sm font-medium">
                Contactar
              </button>
            </div>
          )}
        </motion.div>
      </div>

      {/* Upcoming Classes & Payments */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Classes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-[var(--text-primary)]">
              Mis Próximas Clases
            </h2>
            <button className="px-4 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:opacity-90 transition-opacity text-sm font-medium">
              + Agendar
            </button>
          </div>
          {upcomingAppointments.length > 0 ? (
            <div className="space-y-4">
              {upcomingAppointments.map((apt, index) => (
                <motion.div
                  key={apt.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="p-4 rounded-lg bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 border border-green-200 dark:border-green-800"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="font-bold text-[var(--text-primary)] text-lg">
                        {new Date(apt.date).toLocaleDateString('es-ES', { 
                          weekday: 'long',
                          day: 'numeric',
                          month: 'long'
                        })}
                      </p>
                      <p className="text-2xl font-bold text-green-600">{apt.time}</p>
                    </div>
                    <span className="px-3 py-1 bg-green-600 text-white rounded-full text-xs font-medium">
                      {apt.type === 'practical' ? 'Práctica' : 'Teórica'}
                    </span>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-[var(--text-primary)]">
                      <GraduationCap size={16} />
                      <span>Instructor: {apt.instructorName}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[var(--text-secondary)]">
                      <Clock size={16} />
                      <span>{apt.duration} minutos</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Calendar size={48} className="mx-auto text-[var(--text-muted)] mb-3" />
              <p className="text-[var(--text-muted)] mb-4">No tienes clases programadas</p>
              <button className="px-6 py-2 bg-gradient-to-r from-[var(--auth-primary)] to-[var(--auth-secondary)] text-white rounded-lg hover:opacity-90 transition-opacity">
                Agendar mi primera clase
              </button>
            </div>
          )}
        </motion.div>

        {/* Payments */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700"
        >
          <h2 className="text-xl font-bold text-[var(--text-primary)] mb-6">
            Estado de Pagos
          </h2>

          {/* Pending Payments */}
          {pendingPayments.length > 0 && (
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <AlertCircle size={20} className="text-orange-600" />
                <h3 className="font-semibold text-[var(--text-primary)]">Pagos Pendientes</h3>
              </div>
              {pendingPayments.map((payment) => (
                <div
                  key={payment.id}
                  className="p-4 rounded-lg bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 mb-3"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="font-medium text-[var(--text-primary)]">{payment.concept}</p>
                      <p className="text-sm text-[var(--text-muted)]">
                        Vence: {new Date(payment.date).toLocaleDateString('es-ES')}
                      </p>
                    </div>
                    <p className="text-xl font-bold text-orange-600">€{payment.amount}</p>
                  </div>
                  <button className="w-full mt-2 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors text-sm font-medium">
                    Pagar Ahora
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Payment History */}
          <div>
            <h3 className="font-semibold text-[var(--text-primary)] mb-3">Historial de Pagos</h3>
            <div className="space-y-2">
              {myPayments
                .filter((p) => p.status === 'completed')
                .slice(0, 3)
                .map((payment) => (
                  <div
                    key={payment.id}
                    className="p-3 rounded-lg bg-gray-50 dark:bg-gray-700 flex items-center justify-between"
                  >
                    <div>
                      <p className="text-sm font-medium text-[var(--text-primary)]">{payment.concept}</p>
                      <p className="text-xs text-[var(--text-muted)]">
                        {new Date(payment.date).toLocaleDateString('es-ES')}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-green-600">€{payment.amount}</p>
                      <CheckCircle size={14} className="text-green-600 ml-auto mt-1" />
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

