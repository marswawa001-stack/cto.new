// Common types for the calculator framework

export interface ValidationError {
  message: string;
  field?: string;
}

export interface FieldConfig {
  name: string;
  label: string;
  description?: string;
  required?: boolean;
  placeholder?: string;
  unit?: string;
}

export interface NumberFieldConfig extends FieldConfig {
  type: 'number';
  min?: number;
  max?: number;
  step?: number;
  defaultValue?: number;
}

export interface SelectOption {
  value: string | number;
  label: string;
}

export interface SelectFieldConfig extends FieldConfig {
  type: 'select';
  options: SelectOption[];
  defaultValue?: string | number;
}

export interface ToggleOption {
  value: string | number;
  label: string;
}

export interface ToggleFieldConfig extends FieldConfig {
  type: 'toggle';
  options: ToggleOption[];
  defaultValue?: string | number;
}

export type FieldConfigType = NumberFieldConfig | SelectFieldConfig | ToggleFieldConfig;

export interface CalculatorMetadata {
  slug: string;
  title: string;
  description: string;
  category?: string;
  tags?: string[];
  fields: FieldConfigType[];
}

export interface CalculationResult {
  value: number;
  unit?: string;
  formatted: string;
}

export interface CalculatorInputs {
  [key: string]: string | number | boolean;
}

export interface CalculatorFunction {
  (inputs: CalculatorInputs): CalculationResult | CalculationResult[];
}

export interface Calculator {
  slug: string;
  metadata: CalculatorMetadata;
  compute: CalculatorFunction;
}

export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
}

// Unit conversion types
export interface UnitConversion {
  factor: number; // Multiply by this to convert to base unit
  offset?: number; // Add this after multiplying (for temperature)
}

export type UnitType = 'length' | 'weight' | 'temperature' | 'area' | 'volume' | 'time' | 'custom';

export interface Unit {
  name: string;
  symbol: string;
  type: UnitType;
  conversion: UnitConversion;
}

