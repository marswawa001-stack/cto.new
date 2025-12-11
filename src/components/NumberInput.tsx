import React from 'react';
import { NumberFieldConfig } from '@/types';

interface NumberInputProps {
  config: NumberFieldConfig;
  value: number | string;
  onChange: (value: string) => void;
  error?: string;
  className?: string;
}

export const NumberInput: React.FC<NumberInputProps> = ({
  config,
  value,
  onChange,
  error,
  className = '',
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    
    // Allow empty input or valid number formats
    if (newValue === '' || /^-?\d*\.?\d*$/.test(newValue)) {
      onChange(newValue);
    }
  };

  const handleBlur = () => {
    // Convert empty string to appropriate default or leave as empty for optional fields
    if (value === '' && config.defaultValue !== undefined) {
      onChange(config.defaultValue.toString());
    }
  };

  const inputClasses = `
    block w-full px-3 py-2 border rounded-md shadow-sm placeholder-gray-400
    focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
    ${error ? 'border-red-300 text-red-900 placeholder-red-300' : 'border-gray-300'}
    ${className}
  `.trim();

  return (
    <div className="space-y-1">
      <label htmlFor={config.name} className="block text-sm font-medium text-gray-700">
        {config.label}
        {config.required && <span className="text-red-500 ml-1">*</span>}
      </label>
      
      <div className="relative">
        <input
          id={config.name}
          type="text"
          inputMode="decimal"
          className={inputClasses}
          value={value}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder={config.placeholder}
          min={config.min}
          max={config.max}
          step={config.step}
          aria-describedby={error ? `${config.name}-error` : config.description ? `${config.name}-description` : undefined}
          aria-invalid={!!error}
        />
        
        {config.unit && (
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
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

