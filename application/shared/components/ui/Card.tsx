'use client';

import React, { forwardRef } from 'react';
import { Card as ShadcnCard } from '@/components/ui/card';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  withShadow?: boolean;
  withBorder?: boolean;
  animated?: boolean;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ children, withShadow = true, withBorder = false, animated = true, className = '', ...props }, ref) => {
    const cardClassName = cn(
      'bg-[var(--card-bg)] rounded-2xl p-8',
      withShadow && 'shadow-xl shadow-black/5',
      withBorder && 'border border-[var(--input-border)]',
      className
    );
    
    if (animated) {
      return (
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className={cardClassName}
        >
          {children}
        </motion.div>
      );
    }
    
    return (
      <ShadcnCard
        ref={ref}
        className={cn(
          'p-8',
          withShadow && 'shadow-xl',
          className
        )}
        {...props}
      >
        {children}
      </ShadcnCard>
    );
  }
);

Card.displayName = 'Card';

