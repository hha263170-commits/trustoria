// src/components/ui/Button.tsx
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  id?: string;
  className?: string;
  variant?: 'primary' | 'secondary' | 'gold' | 'outline' | 'dark' | 'amber';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  children: React.ReactNode;
}

export default function Button({
  id,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  children,
  className = '',
  ...props
}: ButtonProps) {
  // Base styles
  let baseStyles = 'inline-flex items-center justify-center font-sans uppercase tracking-wider font-bold rounded-xl transition-all duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed';

  // Variant styles
  const variants = {
    primary: 'bg-gold-500 hover:bg-gold-600 text-neutral-950 shadow-md',
    gold: 'bg-gold-400 hover:bg-gold-500 text-neutral-950 font-bold shadow-md hover:shadow-lg',
    secondary: 'bg-white hover:bg-gold-50 text-neutral-800 border border-gold-200',
    outline: 'border border-gold-300 text-gold-500 hover:bg-gold-500 hover:text-neutral-950 hover:border-gold-500',
    dark: 'bg-neutral-950 hover:bg-neutral-800 text-white border border-neutral-800',
    amber: 'bg-amber-500 hover:bg-amber-600 text-neutral-950 shadow-md'
  };

  // Size styles
  const sizes = {
    sm: 'py-2 px-4 text-[10px]',
    md: 'py-3 px-6 text-xs',
    lg: 'py-3.5 px-8 text-sm'
  };

  const widthStyle = fullWidth ? 'w-full' : '';

  return (
    <button
      id={id}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${widthStyle} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
