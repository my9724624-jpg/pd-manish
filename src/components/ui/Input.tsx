import React from 'react';

interface InputProps {
  label: string;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  required?: boolean;
  multiline?: boolean;
  rows?: number;
  className?: string;
  error?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  required = false,
  multiline = false,
  rows = 4,
  className = '',
  error,
}) => {
  const inputClasses = `
    w-full px-4 py-3 
    bg-glass border border-glass-2 
    rounded-xl text-white placeholder-white-glass
    focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20
    transition-all duration-300
    ${error ? 'border-red-500' : ''}
    ${className}
  `;

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-white-glass">
        {label}
        {required && <span className="text-gold ml-1">*</span>}
      </label>
      
      {multiline ? (
        <textarea
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
          rows={rows}
          className={inputClasses}
        />
      ) : (
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
          className={inputClasses}
        />
      )}
      
      {error && (
        <p className="text-red-400 text-sm">{error}</p>
      )}
    </div>
  );
};