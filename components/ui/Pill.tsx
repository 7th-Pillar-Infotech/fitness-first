'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface PillProps {
  children: ReactNode;
  selected?: boolean;
  onClick?: () => void;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'outline';
  className?: string;
}

export default function Pill({
  children,
  selected = false,
  onClick,
  size = 'md',
  variant = 'default',
  className = '',
}: PillProps) {
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  };

  const variants = {
    default: selected
      ? 'bg-primary text-white shadow-lg shadow-primary/25'
      : 'bg-surface text-surface-dark hover:bg-gray-200',
    outline: selected
      ? 'border-2 border-primary text-primary bg-primary/10'
      : 'border-2 border-gray-200 text-muted hover:border-gray-300',
  };

  return (
    <motion.button
      onClick={onClick}
      whileTap={{ scale: 0.95 }}
      className={`
        rounded-full font-semibold transition-all
        ${sizes[size]}
        ${variants[variant]}
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
    >
      {children}
    </motion.button>
  );
}
