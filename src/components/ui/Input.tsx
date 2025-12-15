import type { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export function Input({ label, className = '', ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-2">
      {label && (
        <label className="text-sm text-grey-400 uppercase tracking-wider">
          {label}
        </label>
      )}
      <input
        className={`bg-surface border border-white/20 px-4 py-3 text-white placeholder:text-grey-400 
          focus:outline-none focus:border-electric-lime transition-colors ${className}`}
        {...props}
      />
    </div>
  );
}
