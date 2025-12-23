'use client';

import { motion, AnimatePresence } from 'framer-motion';

interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  className?: string;
}

export default function Checkbox({
  checked,
  onChange,
  label,
  className = '',
}: CheckboxProps) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className={`flex items-center gap-3 group ${className}`}
    >
      <div
        className={`
          w-6 h-6 rounded-md border-2 flex items-center justify-center
          transition-all duration-200
          ${checked
            ? 'bg-accent border-accent'
            : 'border-gray-300 group-hover:border-gray-400'
          }
        `}
      >
        <AnimatePresence>
          {checked && (
            <motion.svg
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              className="w-4 h-4 text-white"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="20 6 9 17 4 12" />
            </motion.svg>
          )}
        </AnimatePresence>
      </div>
      {label && (
        <span
          className={`
            font-medium transition-all
            ${checked ? 'text-muted line-through' : 'text-surface-dark'}
          `}
        >
          {label}
        </span>
      )}
    </button>
  );
}
