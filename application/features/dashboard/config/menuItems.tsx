import {
  LayoutDashboard,
  Users,
  Car,
  Calendar,
  DollarSign,
  FileText,
  GraduationCap,
  UserCheck,
  Settings,
  BarChart3,
  ClipboardList,
  Wrench,
  BookOpen,
  Clock,
  CreditCard,
  Download,
} from 'lucide-react';

export const adminMenuItems = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: <LayoutDashboard size={20} />,
    href: '/panel/admin',
  },
  {
    id: 'academias',
    label: 'Gestión de Academias',
    icon: <GraduationCap size={20} />,
    children: [
      {
        id: 'academias-lista',
        label: 'Lista de Academias',
        icon: <ClipboardList size={18} />,
        href: '/panel/admin/academias',
        badge: 'Coming Soon',
      },
      {
        id: 'academias-proceso',
        label: 'Proceso de Academia',
        icon: <BarChart3 size={18} />,
        href: '/panel/admin/academias/proceso',
        badge: 'Coming Soon',
      },
    ],
  },
  {
    id: 'vehiculos',
    label: 'Vehículos',
    icon: <Car size={20} />,
    children: [
      {
        id: 'vehiculos-lista',
        label: 'Lista de Vehículos',
        icon: <Car size={18} />,
        href: '/panel/admin/vehiculos',
        badge: 'Coming Soon',
      },
      {
        id: 'vehiculos-mantenimiento',
        label: 'Mantenimiento',
        icon: <Wrench size={18} />,
        href: '/panel/admin/vehiculos/mantenimiento',
        badge: 'Coming Soon',
      },
      {
        id: 'vehiculos-checklist',
        label: 'Checklist',
        icon: <ClipboardList size={18} />,
        href: '/panel/admin/vehiculos/checklist',
        badge: 'Coming Soon',
      },
    ],
  },
  {
    id: 'usuarios',
    label: 'Usuarios',
    icon: <Users size={20} />,
    children: [
      {
        id: 'asesores',
        label: 'Asesores',
        icon: <UserCheck size={18} />,
        href: '/panel/admin/usuarios/asesores',
        badge: 'Coming Soon',
      },
      {
        id: 'instructores',
        label: 'Instructores',
        icon: <GraduationCap size={18} />,
        href: '/panel/admin/usuarios/instructores',
        badge: 'Coming Soon',
      },
      {
        id: 'alumnos',
        label: 'Alumnos',
        icon: <Users size={18} />,
        href: '/panel/admin/usuarios/alumnos',
        badge: 'Coming Soon',
      },
    ],
  },
  {
    id: 'agendamiento',
    label: 'Agendamiento',
    icon: <Calendar size={20} />,
    children: [
      {
        id: 'agenda-calendario',
        label: 'Calendario',
        icon: <Calendar size={18} />,
        href: '/panel/admin/agendamiento/calendario',
        badge: 'Coming Soon',
      },
      {
        id: 'agenda-clases',
        label: 'Clases Programadas',
        icon: <Clock size={18} />,
        href: '/panel/admin/agendamiento/clases',
        badge: 'Coming Soon',
      },
      {
        id: 'agenda-disponibilidad',
        label: 'Disponibilidad',
        icon: <ClipboardList size={18} />,
        href: '/panel/admin/agendamiento/disponibilidad',
        badge: 'Coming Soon',
      },
    ],
  },
  {
    id: 'finanzas',
    label: 'Finanzas',
    icon: <DollarSign size={20} />,
    children: [
      {
        id: 'finanzas-pagos',
        label: 'Pagos',
        icon: <CreditCard size={18} />,
        href: '/panel/admin/finanzas/pagos',
        badge: 'Coming Soon',
      },
      {
        id: 'finanzas-ingresos',
        label: 'Ingresos',
        icon: <DollarSign size={18} />,
        href: '/panel/admin/finanzas/ingresos',
        badge: 'Coming Soon',
      },
      {
        id: 'finanzas-gastos',
        label: 'Gastos',
        icon: <FileText size={18} />,
        href: '/panel/admin/finanzas/gastos',
        badge: 'Coming Soon',
      },
    ],
  },
  {
    id: 'reportes',
    label: 'Reportes',
    icon: <FileText size={20} />,
    children: [
      {
        id: 'reportes-general',
        label: 'Reporte General',
        icon: <BarChart3 size={18} />,
        href: '/panel/admin/reportes/general',
        badge: 'Coming Soon',
      },
      {
        id: 'reportes-descargar',
        label: 'Descargar Informes',
        icon: <Download size={18} />,
        href: '/panel/admin/reportes/descargar',
        badge: 'Coming Soon',
      },
    ],
  },
  {
    id: 'configuracion',
    label: 'Configuración',
    icon: <Settings size={20} />,
    href: '/panel/admin/configuracion',
    badge: 'Coming Soon',
  },
];

export const instructorMenuItems = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: <LayoutDashboard size={20} />,
    href: '/panel/instructor',
  },
  {
    id: 'mis-clases',
    label: 'Mis Clases',
    icon: <BookOpen size={20} />,
    children: [
      {
        id: 'clases-programadas',
        label: 'Clases Programadas',
        icon: <Calendar size={18} />,
        href: '/panel/instructor/clases/programadas',
        badge: 'Coming Soon',
      },
      {
        id: 'clases-historial',
        label: 'Historial',
        icon: <Clock size={18} />,
        href: '/panel/instructor/clases/historial',
        badge: 'Coming Soon',
      },
    ],
  },
  {
    id: 'vehiculos',
    label: 'Vehículos',
    icon: <Car size={20} />,
    children: [
      {
        id: 'vehiculos-asignados',
        label: 'Vehículos Asignados',
        icon: <Car size={18} />,
        href: '/panel/instructor/vehiculos',
        badge: 'Coming Soon',
      },
      {
        id: 'vehiculos-checklist',
        label: 'Checklist Diario',
        icon: <ClipboardList size={18} />,
        href: '/panel/instructor/vehiculos/checklist',
        badge: 'Coming Soon',
      },
    ],
  },
  {
    id: 'alumnos',
    label: 'Mis Alumnos',
    icon: <Users size={20} />,
    children: [
      {
        id: 'alumnos-activos',
        label: 'Alumnos Activos',
        icon: <Users size={18} />,
        href: '/panel/instructor/alumnos',
        badge: 'Coming Soon',
      },
      {
        id: 'alumnos-progreso',
        label: 'Progreso',
        icon: <BarChart3 size={18} />,
        href: '/panel/instructor/alumnos/progreso',
        badge: 'Coming Soon',
      },
    ],
  },
  {
    id: 'disponibilidad',
    label: 'Mi Disponibilidad',
    icon: <Calendar size={20} />,
    href: '/panel/instructor/disponibilidad',
    badge: 'Coming Soon',
  },
  {
    id: 'reportes',
    label: 'Mis Reportes',
    icon: <FileText size={20} />,
    href: '/panel/instructor/reportes',
    badge: 'Coming Soon',
  },
];

export const asesorMenuItems = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: <LayoutDashboard size={20} />,
    href: '/panel/asesor',
  },
  {
    id: 'alumnos',
    label: 'Gestión de Alumnos',
    icon: <Users size={20} />,
    children: [
      {
        id: 'alumnos-lista',
        label: 'Lista de Alumnos',
        icon: <Users size={18} />,
        href: '/panel/asesor/alumnos',
        badge: 'Coming Soon',
      },
      {
        id: 'alumnos-nuevo',
        label: 'Registrar Alumno',
        icon: <UserCheck size={18} />,
        href: '/panel/asesor/alumnos/nuevo',
        badge: 'Coming Soon',
      },
      {
        id: 'alumnos-seguimiento',
        label: 'Seguimiento',
        icon: <BarChart3 size={18} />,
        href: '/panel/asesor/alumnos/seguimiento',
        badge: 'Coming Soon',
      },
    ],
  },
  {
    id: 'agendamiento',
    label: 'Agendamiento',
    icon: <Calendar size={20} />,
    children: [
      {
        id: 'agenda-nueva',
        label: 'Agendar Clase',
        icon: <Calendar size={18} />,
        href: '/panel/asesor/agendamiento/nueva',
        badge: 'Coming Soon',
      },
      {
        id: 'agenda-clases',
        label: 'Clases Agendadas',
        icon: <Clock size={18} />,
        href: '/panel/asesor/agendamiento/clases',
        badge: 'Coming Soon',
      },
    ],
  },
  {
    id: 'pagos',
    label: 'Pagos',
    icon: <DollarSign size={20} />,
    children: [
      {
        id: 'pagos-registrar',
        label: 'Registrar Pago',
        icon: <CreditCard size={18} />,
        href: '/panel/asesor/pagos/registrar',
        badge: 'Coming Soon',
      },
      {
        id: 'pagos-historial',
        label: 'Historial',
        icon: <FileText size={18} />,
        href: '/panel/asesor/pagos/historial',
        badge: 'Coming Soon',
      },
    ],
  },
  {
    id: 'reportes',
    label: 'Reportes',
    icon: <FileText size={20} />,
    href: '/panel/asesor/reportes',
    badge: 'Coming Soon',
  },
];

export const alumnoMenuItems = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: <LayoutDashboard size={20} />,
    href: '/panel/alumno',
  },
  {
    id: 'mis-clases',
    label: 'Mis Clases',
    icon: <BookOpen size={20} />,
    children: [
      {
        id: 'clases-agendar',
        label: 'Agendar Clase',
        icon: <Calendar size={18} />,
        href: '/panel/alumno/clases/agendar',
        badge: 'Coming Soon',
      },
      {
        id: 'clases-programadas',
        label: 'Clases Programadas',
        icon: <Clock size={18} />,
        href: '/panel/alumno/clases/programadas',
        badge: 'Coming Soon',
      },
      {
        id: 'clases-historial',
        label: 'Historial',
        icon: <ClipboardList size={18} />,
        href: '/panel/alumno/clases/historial',
        badge: 'Coming Soon',
      },
    ],
  },
  {
    id: 'mi-progreso',
    label: 'Mi Progreso',
    icon: <BarChart3 size={20} />,
    children: [
      {
        id: 'progreso-general',
        label: 'Progreso General',
        icon: <BarChart3 size={18} />,
        href: '/panel/alumno/progreso',
        badge: 'Coming Soon',
      },
      {
        id: 'progreso-examenes',
        label: 'Exámenes',
        icon: <FileText size={18} />,
        href: '/panel/alumno/progreso/examenes',
        badge: 'Coming Soon',
      },
    ],
  },
  {
    id: 'pagos',
    label: 'Mis Pagos',
    icon: <DollarSign size={20} />,
    children: [
      {
        id: 'pagos-pendientes',
        label: 'Pagos Pendientes',
        icon: <CreditCard size={18} />,
        href: '/panel/alumno/pagos/pendientes',
        badge: 'Coming Soon',
      },
      {
        id: 'pagos-historial',
        label: 'Historial de Pagos',
        icon: <FileText size={18} />,
        href: '/panel/alumno/pagos/historial',
        badge: 'Coming Soon',
      },
    ],
  },
  {
    id: 'documentos',
    label: 'Mis Documentos',
    icon: <FileText size={20} />,
    href: '/panel/alumno/documentos',
    badge: 'Coming Soon',
  },
  {
    id: 'instructor',
    label: 'Mi Instructor',
    icon: <GraduationCap size={20} />,
    href: '/panel/alumno/instructor',
    badge: 'Coming Soon',
  },
];

