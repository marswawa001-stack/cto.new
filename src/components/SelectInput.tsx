import React from 'react';
import { SelectFieldConfig } from '@/types';

interface SelectInputProps {
  config: SelectFieldConfig;
  value: string | number;
  onChange: (value: string | number) => void;
  error?: string;
  className?: string;
}

export const SelectInput: React.FC<SelectInputProps> = ({
  config,
  value,
  onChange,
  error,
  className = '',
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedValue = e.target.value;
    
    // Convert back to original type if needed
    const numericValue = config.options.find(opt => opt.value.toString() === selectedValue)?.value;
    onChange(numericValue ?? selectedValue);
  };

  const selectClasses = `
    block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 
    focus:ring-blue-500 focus:border-blue-500
    ${error ? 'border-red-300 text-red-900' : 'border-gray-300'}
    ${className}
  `.trim();

  return (
    <div className="space-y-1">
      <label htmlFor={config.name} className="block text-sm font-medium text-gray-700">
        {config.label}
        {config.required && <span className="text-red-500 ml-1">*</span>}
      </label>
      
      <div className="relative">
        <select
          id={config.name}
          className={selectClasses}
          value={value?.toString() || ''}
          onChange={handleChange}
          aria-describedby={error ? `${config.name}-error` : config.description ? `${config.name}-description` : undefined}
          aria-invalid={!!error}
        >
          <option value="" disabled>
            {config.placeholder || 'Select an option'}
          </option>
          {config.options.map((option) => (
            <option key={option.value.toString()} value={option.value.toString()}>
              {option.label}
            </option>
          ))}
        </select>
        
        {config.unit && (
          <div className="absolute inset-y-0 right-8 flex items-center pointer-events-none">
            <span className="text-gray-500 sm:text-sm">{config.unit}</span>
          </div>
        )}
      </div>
      
      {config.description && !error && (
        <p id={`${config.name}-description`} className="text-sm text-gray-500">
          {config.description}
        </p>
      )}
      
      {error && (
        <p id={`${config.name}-error`} className="text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
};

