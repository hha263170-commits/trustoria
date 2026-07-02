// src/components/ui/FormInput.tsx
import React from 'react';

interface FormInputProps {
  id: string;
  className?: string;
  label?: string;
  isTextArea?: boolean;
  rows?: number;
  containerClass?: string;
  error?: string;
  type?: string;
  name?: string;
  placeholder?: string;
  required?: boolean;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  [key: string]: any;
}

export default function FormInput({
  id,
  label,
  isTextArea = false,
  rows = 4,
  containerClass = '',
  error,
  className = '',
  ...props
}: FormInputProps) {
  const inputBaseClasses = 'w-full px-4 py-3 bg-white/50 border border-gold-200 text-neutral-800 rounded-xl focus:ring-1 focus:ring-gold-400 focus:border-gold-400 outline-none transition-all placeholder:text-neutral-400 text-sm';
  const textareaClasses = isTextArea ? 'resize-none' : '';
  const errorClasses = error ? 'border-red-400 focus:ring-red-400 focus:border-red-400' : '';

  return (
    <div className={`space-y-1.5 ${containerClass}`}>
      {label && (
        <label htmlFor={id} className="block text-xs uppercase tracking-wider text-neutral-500 font-semibold font-sans">
          {label}
        </label>
      )}

      {isTextArea ? (
        <textarea
          id={id}
          rows={rows}
          className={`${inputBaseClasses} ${textareaClasses} ${errorClasses} ${className}`}
          {...(props as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
        />
      ) : (
        <input
          id={id}
          className={`${inputBaseClasses} ${errorClasses} ${className}`}
          {...(props as React.InputHTMLAttributes<HTMLInputElement>)}
        />
      )}

      {error && (
        <p className="text-[11px] text-red-500 font-sans mt-1">{error}</p>
      )}
    </div>
  );
}
