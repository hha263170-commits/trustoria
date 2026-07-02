// src/components/ui/Card.tsx
import React from 'react';
import { motion } from 'motion/react';

interface CardProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
  bg?: 'white' | 'glass' | 'dark' | 'none';
  onClick?: () => void;
}

export default function Card({
  id,
  children,
  className = '',
  hoverEffect = true,
  bg = 'white',
  onClick
}: CardProps) {
  const bgClasses = {
    white: 'bg-white border border-gold-100 shadow-md rounded-3xl',
    glass: 'bg-white/80 backdrop-blur-md border border-white/20 shadow-lg rounded-3xl',
    dark: 'bg-neutral-900 border border-neutral-800 shadow-xl rounded-3xl text-white',
    none: 'bg-transparent border-none shadow-none'
  };

  const hoverStyle = hoverEffect ? 'hover:shadow-xl hover:-translate-y-1 transition-all duration-300' : '';

  return (
    <motion.div
      id={id}
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`p-6 sm:p-8 overflow-hidden ${bgClasses[bg]} ${hoverStyle} ${onClick ? 'cursor-pointer' : ''} ${className}`}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
}
