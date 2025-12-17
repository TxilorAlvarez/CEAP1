'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, LogOut } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface MenuItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  href?: string;
  badge?: string | number;
  children?: Omit<MenuItem, 'children'>[];
}

interface SidebarProps {
  menuItems: MenuItem[];
  logo?: React.ReactNode;
  userRole: string;
}

export const Sidebar = ({ menuItems, logo, userRole }: SidebarProps) => {
  const [isOpen, setIsOpen] = useState(true);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [expandedMenus, setExpandedMenus] = useState<string[]>([]);
  const router = useRouter();

  const toggleMenu = (menuId: string) => {
    setExpandedMenus((prev) =>
      prev.includes(menuId)
        ? prev.filter((id) => id !== menuId)
        : [...prev, menuId]
    );
  };

  const handleLogout = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
    }
    router.push('/autenticacion/iniciar-sesion');
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="p-6 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-3">
          {logo}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                className="overflow-hidden"
              >
                <h2 className="text-xl font-bold bg-gradient-to-r from-[var(--auth-primary)] to-[var(--auth-secondary)] bg-clip-text text-transparent">
                  CEAPI
                </h2>
                <p className="text-xs text-[var(--text-muted)] capitalize">
                  Panel {userRole}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 overflow-y-auto p-4 space-y-1">
        {menuItems.map((item) => (
          <div key={item.id}>
            {item.children ? (
              // Menu with submenu
              <div>
                <button
                  onClick={() => toggleMenu(item.id)}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-[var(--text-secondary)] hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors group"
                >
                  <span className="text-[var(--auth-primary)] group-hover:scale-110 transition-transform">
                    {item.icon}
                  </span>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex-1 text-left font-medium"
                      >
                        {item.label}
                      </motion.span>
                    )}
                  </AnimatePresence>
                  {item.badge && isOpen && (
                    <span className="px-2 py-0.5 text-xs bg-[var(--auth-error)] text-white rounded-full">
                      {item.badge}
                    </span>
                  )}
                  {isOpen && (
                    <ChevronDown
                      size={16}
                      className={`transition-transform ${
                        expandedMenus.includes(item.id) ? 'rotate-180' : ''
                      }`}
                    />
                  )}
                </button>

                <AnimatePresence>
                  {expandedMenus.includes(item.id) && isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="ml-4 mt-1 space-y-1 overflow-hidden"
                    >
                      {item.children.map((child) => (
                        <Link
                          key={child.id}
                          href={child.href || '#'}
                          className="flex items-center gap-3 px-4 py-2 rounded-lg text-sm text-[var(--text-secondary)] hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                        >
                          <span className="text-[var(--auth-primary)]">
                            {child.icon}
                          </span>
                          <span>{child.label}</span>
                          {child.badge && (
                            <span className="ml-auto px-2 py-0.5 text-xs bg-[var(--auth-warning)] text-white rounded-full">
                              {child.badge}
                            </span>
                          )}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              // Simple menu item
              <Link
                href={item.href || '#'}
                className="flex items-center gap-3 px-4 py-3 rounded-lg text-[var(--text-secondary)] hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors group"
              >
                <span className="text-[var(--auth-primary)] group-hover:scale-110 transition-transform">
                  {item.icon}
                </span>
                <AnimatePresence>
                  {isOpen && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex-1 font-medium"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
                {item.badge && isOpen && (
                  <span className="px-2 py-0.5 text-xs bg-[var(--auth-error)] text-white rounded-full">
                    {item.badge}
                  </span>
                )}
              </Link>
            )}
          </div>
        ))}
      </nav>

      {/* Logout Button */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors group"
        >
          <LogOut size={20} className="group-hover:scale-110 transition-transform" />
          <AnimatePresence>
            {isOpen && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="font-medium"
              >
                Cerrar sesión
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: isOpen ? 280 : 80 }}
        className="hidden lg:block fixed left-0 top-0 h-screen bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 z-30"
      >
        <SidebarContent />
        
        {/* Toggle Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="absolute -right-3 top-8 w-6 h-6 bg-[var(--auth-primary)] text-white rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-lg"
        >
          <ChevronDown
            size={16}
            className={`transition-transform ${isOpen ? 'rotate-90' : '-rotate-90'}`}
          />
        </button>
      </motion.aside>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileOpen(false)}
              className="lg:hidden fixed inset-0 bg-black/50 z-40"
            />

            {/* Sidebar */}
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'tween' }}
              className="lg:hidden fixed left-0 top-0 h-screen w-72 bg-white dark:bg-gray-900 z-50"
            >
              <SidebarContent />
              
              {/* Close Button */}
              <button
                onClick={() => setIsMobileOpen(false)}
                className="absolute -right-12 top-4 w-10 h-10 bg-white dark:bg-gray-900 rounded-r-lg flex items-center justify-center shadow-lg"
              >
                <X size={20} />
              </button>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileOpen(true)}
        className="lg:hidden fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-[var(--gradient-start)] to-[var(--gradient-end)] text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform z-30"
      >
        <Menu size={24} />
      </button>

      {/* Spacer for desktop */}
      <div className={`hidden lg:block ${isOpen ? 'w-72' : 'w-20'} flex-shrink-0 transition-all`} />
    </>
  );
};

