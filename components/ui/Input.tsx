'use client';

import { ChangeEvent } from 'react';

interface InputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: 'text' | 'email' | 'number';
  size?: 'md' | 'lg' | 'xl';
  className?: string;
  autoFocus?: boolean;
}

export default function Input({
  value,
  onChange,
  placeholder = '',
  type = 'text',
  size = 'lg',
  className = '',
  autoFocus = false,
}: InputProps) {
  const sizes = {
    md: 'px-4 py-3 text-base',
    lg: 'px-5 py-4 text-lg',
    xl: 'px-6 py-5 text-xl',
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  return (
    <input
      type={type}
      value={value}
      onChange={handleChange}
      placeholder={placeholder}
      autoFocus={autoFocus}
      className={`
        w-full bg-surface rounded-xl font-medium
        placeholder:text-muted-light
        focus:ring-2 focus:ring-primary focus:bg-white
        transition-all duration-200
        ${sizes[size]}
        ${className}
      `}
    />
  );
}
