'use client';

import { Calendar, Users, Car, Clock, TrendingUp, BookOpen } from 'lucide-react';
import { StatCard } from '@/shared/components/dashboard';
import { mockAppointments, mockStudents, mockVehicles } from '../../data/mockData';
import { motion } from 'framer-motion';

export const InstructorDashboardView = () => {
  const instructorId = '2'; // Current instructor ID from auth
  
  const myAppointments = mockAppointments.filter((apt) => apt.instructorId === instructorId);
  const todayAppointments = myAppointments.filter(
    (apt) => apt.date === new Date().toISOString().split('T')[0]
  );
  const upcomingAppointments = myAppointments.filter(
    (apt) => new Date(apt.date) > new Date()
  ).slice(0, 5);
  
  const myStudents = mockStudents.filter((s) => s.instructorId === instructorId);
  const myVehicles = mockVehicles.filter((v) => v.status === 'available' || v.status === 'in_use');

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-[var(--text-primary)] mb-2">
          Dashboard Instructor
        </h1>
        <p className="text-[var(--text-secondary)]">
          Gestiona tus clases y alumnos
        </p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Mis Alumnos"
          value={myStudents.length}
          icon={<Users size={24} />}
          color="blue"
        />
        <StatCard
          title="Clases Hoy"
          value={todayAppointments.length}
          icon={<Calendar size={24} />}
          color="purple"
        />
        <StatCard
          title="Próximas Clases"
          value={upcomingAppointments.length}
          icon={<Clock size={24} />}
          color="green"
        />
        <StatCard
          title="Horas del Mes"
          value={48}
          icon={<TrendingUp size={24} />}
          trend={{ value: 12, isPositive: true }}
          color="orange"
        />
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Schedule */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-[var(--text-primary)]">
              Mi Horario de Hoy
            </h2>
            <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full text-sm font-medium">
              {todayAppointments.length} clases
            </span>
          </div>
          {todayAppointments.length > 0 ? (
            <div className="space-y-4">
              {todayAppointments.map((apt, index) => (
                <motion.div
                  key={apt.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="p-4 rounded-lg bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border border-blue-200 dark:border-blue-800"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="font-bold text-[var(--text-primary)] text-lg">{apt.time}</p>
                      <p className="text-sm text-[var(--text-muted)]">{apt.duration} minutos</p>
                    </div>
                    <span className="px-3 py-1 bg-blue-600 text-white rounded-full text-xs font-medium">
                      Práctica
                    </span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-[var(--text-primary)]">
                      <Users size={16} />
                      <span className="font-medium">{apt.studentName}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[var(--text-secondary)]">
                      <Car size={16} />
                      <span className="text-sm">{apt.vehiclePlate}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Calendar size={48} className="mx-auto text-[var(--text-muted)] mb-3" />
              <p className="text-[var(--text-muted)]">No tienes clases programadas para hoy</p>
              <p className="text-sm text-[var(--text-muted)] mt-1">¡Disfruta tu día libre! 🎉</p>
            </div>
          )}
        </motion.div>

        {/* My Students */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-[var(--text-primary)]">
              Mis Alumnos Activos
            </h2>
            <span className="text-sm text-[var(--auth-primary)] hover:underline cursor-pointer">
              Ver todos
            </span>
          </div>
          <div className="space-y-4">
            {myStudents.map((student, index) => (
              <motion.div
                key={student.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="p-4 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors border border-gray-100 dark:border-gray-700"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-[var(--auth-primary)] to-[var(--auth-secondary)] rounded-full flex items-center justify-center text-white font-bold text-lg">
                    {student.name.split(' ')[0][0]}{student.name.split(' ')[1][0]}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-[var(--text-primary)]">{student.name}</p>
                    <p className="text-xs text-[var(--text-muted)]">
                      {student.practicalHours}h prácticas • {student.theoreticalHours}h teóricas
                    </p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[var(--text-muted)]">Progreso</span>
                    <span className="font-medium text-[var(--text-primary)]">{student.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-[var(--auth-primary)] to-[var(--auth-secondary)] h-2 rounded-full transition-all"
                      style={{ width: `${student.progress}%` }}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Upcoming Classes & Vehicles */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Classes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700"
        >
          <h2 className="text-xl font-bold text-[var(--text-primary)] mb-4">
            Próximas Clases
          </h2>
          <div className="space-y-3">
            {upcomingAppointments.map((apt) => (
              <div
                key={apt.id}
                className="p-3 rounded-lg bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 flex items-center justify-between"
              >
                <div className="flex-1">
                  <p className="font-medium text-[var(--text-primary)]">{apt.studentName}</p>
                  <p className="text-sm text-[var(--text-muted)]">
                    {new Date(apt.date).toLocaleDateString('es-ES', { 
                      weekday: 'short', 
                      day: 'numeric', 
                      month: 'short' 
                    })} • {apt.time}
                  </p>
                </div>
                <span className="px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded text-xs font-medium">
                  {apt.vehiclePlate}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* My Vehicles */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700"
        >
          <h2 className="text-xl font-bold text-[var(--text-primary)] mb-4">
            Vehículos Disponibles
          </h2>
          <div className="grid grid-cols-1 gap-3">
            {myVehicles.map((vehicle) => (
              <div
                key={vehicle.id}
                className="p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-[var(--auth-primary)] transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-gradient-to-r from-[var(--auth-primary)] to-[var(--auth-secondary)] rounded-lg">
                      <Car size={20} className="text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-[var(--text-primary)]">
                        {vehicle.brand} {vehicle.model}
                      </p>
                      <p className="text-sm text-[var(--text-muted)]">{vehicle.plate}</p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    vehicle.status === 'available'
                      ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400'
                      : 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                  }`}>
                    {vehicle.status === 'available' ? 'Disponible' : 'En uso'}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-xs text-[var(--text-muted)]">
                  <span>{vehicle.year}</span>
                  <span className="capitalize">{vehicle.type}</span>
                  <span>{vehicle.mileage.toLocaleString()} km</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

