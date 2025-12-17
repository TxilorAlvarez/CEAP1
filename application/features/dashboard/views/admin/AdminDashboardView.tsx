'use client';

import { Users, Car, Calendar, DollarSign, TrendingUp, AlertCircle, Clock, CheckCircle } from 'lucide-react';
import { StatCard } from '@/shared/components/dashboard';
import { mockDashboardStats, mockAppointments, mockStudents, mockVehicles } from '../../data/mockData';
import { motion } from 'framer-motion';

export const AdminDashboardView = () => {
  const stats = mockDashboardStats;
  const todayAppointments = mockAppointments.filter(
    (apt) => apt.date === new Date().toISOString().split('T')[0]
  );
  
  const recentStudents = mockStudents.slice(0, 5);
  const maintenanceVehicles = mockVehicles.filter((v) => v.status === 'maintenance');

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-[var(--text-primary)] mb-2">
          Dashboard Administrativo
        </h1>
        <p className="text-[var(--text-secondary)]">
          Bienvenido de vuelta, aquí está un resumen de tu academia
        </p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Alumnos"
          value={stats.totalStudents}
          icon={<Users size={24} />}
          trend={{ value: 12, isPositive: true }}
          color="blue"
        />
        <StatCard
          title="Clases Agendadas"
          value={stats.scheduledAppointments}
          icon={<Calendar size={24} />}
          trend={{ value: 8, isPositive: true }}
          color="purple"
        />
        <StatCard
          title="Vehículos Disponibles"
          value={`${stats.availableVehicles}/${stats.totalVehicles}`}
          icon={<Car size={24} />}
          color="green"
        />
        <StatCard
          title="Ingresos del Mes"
          value={`€${stats.monthlyRevenue.toLocaleString()}`}
          icon={<DollarSign size={24} />}
          trend={{ value: 15, isPositive: true }}
          color="orange"
        />
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Students */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-[var(--text-primary)]">
              Alumnos Recientes
            </h2>
            <span className="text-sm text-[var(--auth-primary)] hover:underline cursor-pointer">
              Ver todos
            </span>
          </div>
          <div className="space-y-4">
            {recentStudents.map((student, index) => (
              <motion.div
                key={student.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-[var(--auth-primary)] to-[var(--auth-secondary)] rounded-full flex items-center justify-center text-white font-medium">
                    {student.name.split(' ')[0][0]}{student.name.split(' ')[1][0]}
                  </div>
                  <div>
                    <p className="font-medium text-[var(--text-primary)]">{student.name}</p>
                    <p className="text-sm text-[var(--text-muted)]">{student.email}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-2">
                    <div className="w-16 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-[var(--auth-primary)] to-[var(--auth-secondary)] h-2 rounded-full"
                        style={{ width: `${student.progress}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium text-[var(--text-primary)]">
                      {student.progress}%
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Today's Appointments */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-[var(--text-primary)]">
              Clases de Hoy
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
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="p-4 rounded-lg bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <p className="font-medium text-[var(--text-primary)]">{apt.studentName}</p>
                      <p className="text-sm text-[var(--text-muted)]">
                        Instructor: {apt.instructorName}
                      </p>
                    </div>
                    <span className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded text-xs font-medium">
                      {apt.time}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-[var(--text-muted)]">
                    <span className="flex items-center gap-1">
                      <Car size={14} />
                      {apt.vehiclePlate}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={14} />
                      {apt.duration} min
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Calendar size={48} className="mx-auto text-[var(--text-muted)] mb-3" />
              <p className="text-[var(--text-muted)]">No hay clases programadas para hoy</p>
            </div>
          )}
        </motion.div>
      </div>

      {/* Alerts Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Maintenance Alerts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
              <AlertCircle className="text-orange-600 dark:text-orange-400" size={24} />
            </div>
            <h2 className="text-xl font-bold text-[var(--text-primary)]">
              Vehículos en Mantenimiento
            </h2>
          </div>
          {maintenanceVehicles.length > 0 ? (
            <div className="space-y-3">
              {maintenanceVehicles.map((vehicle) => (
                <div
                  key={vehicle.id}
                  className="p-3 rounded-lg bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-[var(--text-primary)]">
                        {vehicle.brand} {vehicle.model}
                      </p>
                      <p className="text-sm text-[var(--text-muted)]">{vehicle.plate}</p>
                    </div>
                    <span className="px-2 py-1 bg-orange-200 dark:bg-orange-900 text-orange-700 dark:text-orange-300 rounded text-xs font-medium">
                      Mantenimiento
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-[var(--text-muted)] text-center py-4">
              ✓ Todos los vehículos están operativos
            </p>
          )}
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700"
        >
          <h2 className="text-xl font-bold text-[var(--text-primary)] mb-4">
            Acciones Rápidas
          </h2>
          <div className="grid grid-cols-2 gap-3">
            <button className="p-4 rounded-lg bg-gradient-to-r from-[var(--auth-primary)] to-[var(--auth-secondary)] text-white hover:opacity-90 transition-opacity">
              <Users size={24} className="mx-auto mb-2" />
              <p className="text-sm font-medium">Nuevo Alumno</p>
            </button>
            <button className="p-4 rounded-lg bg-gradient-to-r from-green-500 to-green-600 text-white hover:opacity-90 transition-opacity">
              <Calendar size={24} className="mx-auto mb-2" />
              <p className="text-sm font-medium">Agendar Clase</p>
            </button>
            <button className="p-4 rounded-lg bg-gradient-to-r from-purple-500 to-purple-600 text-white hover:opacity-90 transition-opacity">
              <DollarSign size={24} className="mx-auto mb-2" />
              <p className="text-sm font-medium">Registrar Pago</p>
            </button>
            <button className="p-4 rounded-lg bg-gradient-to-r from-orange-500 to-orange-600 text-white hover:opacity-90 transition-opacity">
              <TrendingUp size={24} className="mx-auto mb-2" />
              <p className="text-sm font-medium">Ver Reportes</p>
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

