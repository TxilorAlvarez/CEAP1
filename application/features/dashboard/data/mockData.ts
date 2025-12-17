export interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  dni: string;
  enrollmentDate: string;
  status: 'active' | 'inactive' | 'completed';
  progress: number;
  practicalHours: number;
  theoreticalHours: number;
  instructorId: string;
  asesorId: string;
  photo?: string;
}

export interface Instructor {
  id: string;
  name: string;
  email: string;
  phone: string;
  dni: string;
  licenseNumber: string;
  specialization: string[];
  activeStudents: number;
  totalHours: number;
  rating: number;
  photo?: string;
}

export interface Vehicle {
  id: string;
  brand: string;
  model: string;
  year: number;
  plate: string;
  type: 'manual' | 'automatic';
  status: 'available' | 'in_use' | 'maintenance';
  lastMaintenance: string;
  nextMaintenance: string;
  mileage: number;
  photo?: string;
}

export interface Appointment {
  id: string;
  studentId: string;
  studentName: string;
  instructorId: string;
  instructorName: string;
  vehicleId: string;
  vehiclePlate: string;
  date: string;
  time: string;
  duration: number;
  type: 'practical' | 'theoretical';
  status: 'scheduled' | 'completed' | 'cancelled';
  notes?: string;
}

export interface Payment {
  id: string;
  studentId: string;
  studentName: string;
  amount: number;
  date: string;
  concept: string;
  method: 'cash' | 'card' | 'transfer';
  status: 'pending' | 'completed' | 'cancelled';
  receiptNumber?: string;
}

export const mockStudents: Student[] = [
  {
    id: '1',
    name: 'Ana García López',
    email: 'ana.garcia@email.com',
    phone: '+34 612 345 678',
    dni: '12345678A',
    enrollmentDate: '2024-01-15',
    status: 'active',
    progress: 65,
    practicalHours: 15,
    theoreticalHours: 20,
    instructorId: '2',
    asesorId: '3',
  },
  {
    id: '2',
    name: 'Carlos Ruiz Martínez',
    email: 'carlos.ruiz@email.com',
    phone: '+34 623 456 789',
    dni: '23456789B',
    enrollmentDate: '2024-02-20',
    status: 'active',
    progress: 45,
    practicalHours: 10,
    theoreticalHours: 15,
    instructorId: '2',
    asesorId: '3',
  },
  {
    id: '3',
    name: 'Laura Fernández Pérez',
    email: 'laura.fernandez@email.com',
    phone: '+34 634 567 890',
    dni: '34567890C',
    enrollmentDate: '2024-03-10',
    status: 'active',
    progress: 80,
    practicalHours: 22,
    theoreticalHours: 25,
    instructorId: '2',
    asesorId: '3',
  },
  {
    id: '4',
    name: 'David Sánchez Torres',
    email: 'david.sanchez@email.com',
    phone: '+34 645 678 901',
    dni: '45678901D',
    enrollmentDate: '2023-11-05',
    status: 'completed',
    progress: 100,
    practicalHours: 30,
    theoreticalHours: 30,
    instructorId: '2',
    asesorId: '3',
  },
];

export const mockInstructors: Instructor[] = [
  {
    id: '2',
    name: 'María Instructor',
    email: 'instructor@ceapi.com',
    phone: '+34 656 789 012',
    dni: '56789012E',
    licenseNumber: 'INS-2024-001',
    specialization: ['Manual', 'Automático', 'Motocicleta'],
    activeStudents: 8,
    totalHours: 450,
    rating: 4.8,
  },
  {
    id: '5',
    name: 'Pedro Instructor García',
    email: 'pedro.instructor@ceapi.com',
    phone: '+34 667 890 123',
    dni: '67890123F',
    licenseNumber: 'INS-2024-002',
    specialization: ['Manual', 'Automático'],
    activeStudents: 6,
    totalHours: 320,
    rating: 4.6,
  },
];

export const mockVehicles: Vehicle[] = [
  {
    id: '1',
    brand: 'Seat',
    model: 'Ibiza',
    year: 2022,
    plate: '1234 ABC',
    type: 'manual',
    status: 'available',
    lastMaintenance: '2024-11-01',
    nextMaintenance: '2025-02-01',
    mileage: 25000,
  },
  {
    id: '2',
    brand: 'Volkswagen',
    model: 'Golf',
    year: 2023,
    plate: '5678 DEF',
    type: 'automatic',
    status: 'in_use',
    lastMaintenance: '2024-10-15',
    nextMaintenance: '2025-01-15',
    mileage: 18000,
  },
  {
    id: '3',
    brand: 'Ford',
    model: 'Fiesta',
    year: 2021,
    plate: '9012 GHI',
    type: 'manual',
    status: 'maintenance',
    lastMaintenance: '2024-12-01',
    nextMaintenance: '2025-03-01',
    mileage: 42000,
  },
  {
    id: '4',
    brand: 'Renault',
    model: 'Clio',
    year: 2023,
    plate: '3456 JKL',
    type: 'automatic',
    status: 'available',
    lastMaintenance: '2024-11-20',
    nextMaintenance: '2025-02-20',
    mileage: 15000,
  },
];

export const mockAppointments: Appointment[] = [
  {
    id: '1',
    studentId: '1',
    studentName: 'Ana García López',
    instructorId: '2',
    instructorName: 'María Instructor',
    vehicleId: '1',
    vehiclePlate: '1234 ABC',
    date: '2024-12-10',
    time: '09:00',
    duration: 60,
    type: 'practical',
    status: 'scheduled',
  },
  {
    id: '2',
    studentId: '2',
    studentName: 'Carlos Ruiz Martínez',
    instructorId: '2',
    instructorName: 'María Instructor',
    vehicleId: '2',
    vehiclePlate: '5678 DEF',
    date: '2024-12-10',
    time: '11:00',
    duration: 60,
    type: 'practical',
    status: 'scheduled',
  },
  {
    id: '3',
    studentId: '3',
    studentName: 'Laura Fernández Pérez',
    instructorId: '2',
    instructorName: 'María Instructor',
    vehicleId: '4',
    vehiclePlate: '3456 JKL',
    date: '2024-12-11',
    time: '10:00',
    duration: 60,
    type: 'practical',
    status: 'scheduled',
  },
];

export const mockPayments: Payment[] = [
  {
    id: '1',
    studentId: '1',
    studentName: 'Ana García López',
    amount: 350,
    date: '2024-01-15',
    concept: 'Matrícula',
    method: 'card',
    status: 'completed',
    receiptNumber: 'REC-2024-001',
  },
  {
    id: '2',
    studentId: '1',
    studentName: 'Ana García López',
    amount: 200,
    date: '2024-02-15',
    concept: 'Mensualidad Febrero',
    method: 'transfer',
    status: 'completed',
    receiptNumber: 'REC-2024-015',
  },
  {
    id: '3',
    studentId: '2',
    studentName: 'Carlos Ruiz Martínez',
    amount: 350,
    date: '2024-02-20',
    concept: 'Matrícula',
    method: 'cash',
    status: 'completed',
    receiptNumber: 'REC-2024-025',
  },
  {
    id: '4',
    studentId: '3',
    studentName: 'Laura Fernández Pérez',
    amount: 200,
    date: '2024-12-05',
    concept: 'Mensualidad Diciembre',
    method: 'card',
    status: 'pending',
  },
];

export interface DashboardStats {
  totalStudents: number;
  activeStudents: number;
  totalInstructors: number;
  totalVehicles: number;
  availableVehicles: number;
  scheduledAppointments: number;
  monthlyRevenue: number;
  pendingPayments: number;
}

export const mockDashboardStats: DashboardStats = {
  totalStudents: 45,
  activeStudents: 38,
  totalInstructors: 8,
  totalVehicles: 12,
  availableVehicles: 8,
  scheduledAppointments: 24,
  monthlyRevenue: 18500,
  pendingPayments: 3200,
};

