'use client';

import { ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

interface MenuItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  href?: string;
  badge?: string | number;
  children?: Omit<MenuItem, 'children'>[];
}

interface DashboardLayoutProps {
  children: ReactNode;
  menuItems: MenuItem[];
  user: {
    name: string;
    email: string;
    role: string;
  };
  logo?: ReactNode;
  notifications?: number;
}

export const DashboardLayout = ({
  children,
  menuItems,
  user,
  logo,
  notifications,
}: DashboardLayoutProps) => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black flex">
      <Sidebar menuItems={menuItems} logo={logo} userRole={user.role} />
      
      <div className="flex-1 flex flex-col">
        <Header user={user} notifications={notifications} />
        
        <main className="flex-1 p-6 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

