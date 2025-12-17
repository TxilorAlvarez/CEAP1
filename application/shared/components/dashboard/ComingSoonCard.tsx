'use client';

import { motion } from 'framer-motion';

interface ComingSoonCardProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
}

export const ComingSoonCard = ({ title, description, icon }: ComingSoonCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 rounded-xl p-8 border-2 border-dashed border-gray-300 dark:border-gray-700 text-center"
    >
      {icon && (
        <div className="inline-flex items-center justify-center w-16 h-16 mb-4 bg-white dark:bg-gray-800 rounded-full text-[var(--auth-primary)]">
          {icon}
        </div>
      )}
      <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2">{title}</h3>
      <p className="text-[var(--text-secondary)] mb-4">{description}</p>
      <span className="inline-block px-4 py-2 bg-gradient-to-r from-[var(--auth-primary)] to-[var(--auth-secondary)] text-white text-sm font-medium rounded-full">
        🚧 Próximamente
      </span>
    </motion.div>
  );
};

