'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { DashboardLayout } from '@/shared/components/layout';
import { GraduationCap } from 'lucide-react';
import { instructorMenuItems } from '@/features/dashboard/config/menuItems';
import { InstructorDashboardView } from '@/features/dashboard/views/instructor/InstructorDashboardView';

export default function InstructorDashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedUser = localStorage.getItem('user');
      if (!storedUser) {
        router.push('/autenticacion/iniciar-sesion');
        return;
      }
      
      const userData = JSON.parse(storedUser);
      if (userData.role !== 'instructor') {
        router.push(`/panel/${userData.role}`);
        return;
      }
      
      setUser(userData);
    }
  }, [router]);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-[var(--auth-primary)] border-t-transparent"></div>
      </div>
    );
  }

  return (
    <DashboardLayout
      menuItems={instructorMenuItems}
      user={user}
      logo={<GraduationCap size={32} className="text-[var(--auth-primary)]" />}
      notifications={3}
    >
      <InstructorDashboardView />
    </DashboardLayout>
  );
}

