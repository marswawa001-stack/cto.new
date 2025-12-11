import React, { useState, useCallback, useMemo } from 'react';
import { 
  CalculatorInputs, 
  CalculationResult, 
  FieldConfigType, 
  ValidationResult, 
  ValidationError 
} from '@/types';
import { calculatorRegistry } from '@/lib/calculators';
import { validateInputs, formatResult } from '@/utils/calculations';
import { NumberInput } from './NumberInput';
import { SelectInput } from './SelectInput';
import { ToggleGroup } from './ToggleGroup';

interface CalculatorShellProps {
  slug: string;
  className?: string;
  onResult?: (result: CalculationResult | CalculationResult[]) => void;
  showValidation?: boolean;
  responsive?: boolean;
}

interface FormState {
  [key: string]: string | number | boolean;
}

interface FormErrors {
  [key: string]: string;
}

export const CalculatorShell: React.FC<CalculatorShellProps> = ({
  slug,
  className = '',
  onResult,
  showValidation = true,
  responsive = true,
}) => {
  const [formData, setFormData] = useState<FormState>({});
  const [errors, setErrors] = useState<FormErrors>({});
  const [result, setResult] = useState<CalculationResult | CalculationResult[] | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  // Get calculator data
  const calculator = useMemo(() => calculatorRegistry.get(slug), [slug]);
  const metadata = calculator?.metadata;

  // Initialize form data with default values
  React.useEffect(() => {
    if (metadata?.fields) {
      const initialData: FormState = {};
      metadata.fields.forEach(field => {
        if (field.defaultValue !== undefined) {
          initialData[field.name] = field.defaultValue;
        }
      });
      setFormData(initialData);
    }
  }, [metadata]);

  // Handle input changes
  const handleInputChange = useCallback((fieldName: string, value: string | number | boolean) => {
    setFormData(prev => ({
      ...prev,
      [fieldName]: value,
    }));

    // Clear field-specific error when user starts typing
    if (errors[fieldName]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[fieldName];
        return newErrors;
      });
    }
  }, [errors]);

  // Validate all inputs
  const validateForm = useCallback((): ValidationResult => {
    if (!metadata) {
      return { isValid: false, errors: [{ message: 'Calculator not found' }] };
    }

    const requiredFields = metadata.fields
      .filter(field => field.required)
      .map(field => field.name);

    const validationResult = validateInputs(formData, requiredFields);
    
    // Convert to field-specific errors
    const fieldErrors: FormErrors = {};
    validationResult.errors.forEach(error => {
      if (error.field) {
        fieldErrors[error.field] = error.message;
      }
    });

    setErrors(fieldErrors);
    return validationResult;
  }, [formData, metadata]);

  // Perform calculation
  const calculate = useCallback(async () => {
    if (!calculator || !metadata) return;

    setIsCalculating(true);
    
    try {
      const validation = validateForm();
      
      if (!validation.isValid) {
        setResult(null);
        return;
      }

      // Convert form data to calculator inputs
      const inputs: CalculatorInputs = {};
      Object.entries(formData).forEach(([key, value]) => {
        if (typeof value === 'string') {
          // Try to parse as number if possible
          const numValue = parseFloat(value);
          inputs[key] = isNaN(numValue) ? value : numValue;
        } else {
          inputs[key] = value;
        }
      });

      const calculationResult = calculator.compute(inputs);
      setResult(calculationResult);
      
      if (onResult) {
        onResult(calculationResult);
      }
    } catch (error) {
      console.error('Calculation error:', error);
      setResult(null);
      setErrors({ _general: 'An error occurred during calculation' });
    } finally {
      setIsCalculating(false);
    }
  }, [calculator, metadata, formData, validateForm, onResult]);

  // Auto-calculate when form data changes (debounced)
  React.useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (metadata && metadata.fields.some(field => formData[field.name] !== undefined)) {
        calculate();
      }
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [formData, calculate, metadata]);

  // Render individual form fields
  const renderField = (field: FieldConfigType) => {
    const value = formData[field.name] ?? '';
    const error = errors[field.name];

    switch (field.type) {
      case 'number':
        return (
          <NumberInput
            key={field.name}
            config={field}
            value={value as string}
            onChange={(newValue) => handleInputChange(field.name, newValue)}
            error={error}
          />
        );
      case 'select':
        return (
          <SelectInput
            key={field.name}
            config={field}
            value={value}
            onChange={(newValue) => handleInputChange(field.name, newValue)}
            error={error}
          />
        );
      case 'toggle':
        return (
          <ToggleGroup
            key={field.name}
            config={field}
            value={value}
            onChange={(newValue) => handleInputChange(field.name, newValue)}
            error={error}
          />
        );
      default:
        return null;
    }
  };

  // Render result display
  const renderResult = () => {
    if (!result) return null;

    if (Array.isArray(result)) {
      return (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">Results</h3>
          <div className="grid gap-4 md:grid-cols-2">
            {result.map((singleResult, index) => (
              <div key={index} className="bg-green-50 p-4 rounded-lg border border-green-200">
                <div className="text-2xl font-bold text-green-800">
                  {singleResult.formatted}
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    return (
      <div className="bg-green-50 p-6 rounded-lg border border-green-200">
        <div className="text-center">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Result</h3>
          <div className="text-3xl font-bold text-green-800">
            {result.formatted}
          </div>
        </div>
      </div>
    );
  };

  if (!metadata) {
    return (
      <div className="bg-red-50 p-6 rounded-lg border border-red-200">
        <p className="text-red-800">Calculator "{slug}" not found.</p>
      </div>
    );
  }

  const layoutClasses = responsive 
    ? 'grid gap-6 lg:grid-cols-2'
    : 'space-y-6';

  const containerClasses = `
    max-w-6xl mx-auto p-6 bg-white rounded-lg shadow-lg
    ${className}
  `.trim();

  return (
    <div className={containerClasses}>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          {metadata.title}
        </h1>
        <p className="text-lg text-gray-600">
          {metadata.description}
        </p>
        {metadata.tags && metadata.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4">
            {metadata.tags.map(tag => (
              <span 
                key={tag}
                className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Content */}
      <div className={layoutClasses}>
        {/* Form Section */}
        <div className="space-y-6">
          <div className="bg-gray-50 p-6 rounded-lg">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Input Parameters
            </h2>
            <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); calculate(); }}>
              {metadata.fields.map(renderField)}
              
              {/* General error display */}
              {errors._general && (
                <div className="bg-red-50 p-4 rounded-md border border-red-200">
                  <p className="text-sm text-red-600">{errors._general}</p>
                </div>
              )}
              
              {/* Calculate button */}
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={isCalculating}
                  className="px-6 py-2 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isCalculating ? 'Calculating...' : 'Calculate'}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Results Section */}
        <div className="space-y-6">
          {renderResult()}
          
          {/* Validation summary */}
          {showValidation && Object.keys(errors).length > 0 && !errors._general && (
            <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
              <h3 className="text-sm font-semibold text-yellow-800 mb-2">
                Please correct the following:
              </h3>
              <ul className="text-sm text-yellow-700 space-y-1">
                {Object.entries(errors).map(([field, message]) => (
                  <li key={field}>
                    {field === '_general' ? message : `${field}: ${message}`}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

