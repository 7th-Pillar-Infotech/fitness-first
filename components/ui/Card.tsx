'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  onClick?: () => void;
  selected?: boolean;
  className?: string;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  hoverable?: boolean;
}

export default function Card({
  children,
  onClick,
  selected = false,
  className = '',
  padding = 'md',
  hoverable = false,
}: CardProps) {
  const paddingSizes = {
    none: '',
    sm: 'p-3',
    md: 'p-4',
    lg: 'p-6',
  };

  return (
    <motion.div
      onClick={onClick}
      whileTap={onClick ? { scale: 0.98 } : undefined}
      whileHover={hoverable ? { y: -2 } : undefined}
      className={`
        bg-white rounded-2xl shadow-card
        ${paddingSizes[padding]}
        ${selected ? 'ring-2 ring-primary shadow-glow' : ''}
        ${onClick ? 'cursor-pointer' : ''}
        ${hoverable ? 'transition-shadow hover:shadow-card-hover' : ''}
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}
