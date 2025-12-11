import React from 'react';
import { ToggleFieldConfig } from '@/types';

interface ToggleGroupProps {
  config: ToggleFieldConfig;
  value: string | number;
  onChange: (value: string | number) => void;
  error?: string;
  className?: string;
}

export const ToggleGroup: React.FC<ToggleGroupProps> = ({
  config,
  value,
  onChange,
  error,
  className = '',
}) => {
  const handleChange = (newValue: string | number) => {
    onChange(newValue);
  };

  const containerClasses = `
    space-y-1
    ${className}
  `.trim();

  const toggleButtonClasses = (isSelected: boolean) => `
    relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent 
    transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
    ${isSelected ? 'bg-blue-600' : 'bg-gray-200'}
  `.trim();

  const toggleCircleClasses = (isSelected: boolean) => `
    inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out
    ${isSelected ? 'translate-x-5' : 'translate-x-0'}
  `.trim();

  const isVertical = config.options.length > 3;

  return (
    <div className={containerClasses}>
      <fieldset>
        <legend className="block text-sm font-medium text-gray-700">
          {config.label}
          {config.required && <span className="text-red-500 ml-1">*</span>}
        </legend>
        
        {config.description && !error && (
          <p className="text-sm text-gray-500 mt-1 mb-2">
            {config.description}
          </p>
        )}
        
        {config.unit && (
          <div className="mb-2">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
              {config.unit}
            </span>
          </div>
        )}

        <div className={isVertical ? 'space-y-2' : 'flex space-x-4'}>
          {config.options.map((option) => {
            const isSelected = value === option.value;
            
            if (config.options.length <= 3) {
              // Use toggle switch for 2-3 options
              return (
                <div key={option.value.toString()} className="flex items-center space-x-3">
                  <button
                    type="button"
                    className={toggleButtonClasses(isSelected)}
                    onClick={() => handleChange(option.value)}
                    role="switch"
                    aria-checked={isSelected}
                    aria-describedby={error ? `${config.name}-error` : undefined}
                  >
                    <span
                      className={toggleCircleClasses(isSelected)}
                      aria-hidden="true"
                    />
                  </button>
                  <label 
                    htmlFor={option.value.toString()} 
                    className="text-sm font-medium text-gray-700 cursor-pointer"
                    onClick={() => handleChange(option.value)}
                  >
                    {option.label}
                  </label>
                </div>
              );
            } else {
              // Use radio buttons for more than 3 options
              return (
                <div key={option.value.toString()} className="flex items-center">
                  <input
                    id={option.value.toString()}
                    name={config.name}
                    type="radio"
                    value={option.value.toString()}
                    checked={isSelected}
                    onChange={() => handleChange(option.value)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                    aria-describedby={error ? `${config.name}-error` : undefined}
                  />
                  <label 
                    htmlFor={option.value.toString()} 
                    className="ml-2 block text-sm text-gray-700 cursor-pointer"
                  >
                    {option.label}
                  </label>
                </div>
              );
            }
          })}
        </div>
      </fieldset>
      
      {error && (
        <p id={`${config.name}-error`} className="text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
};

