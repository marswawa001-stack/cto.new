import { CalculatorInputs, CalculationResult, ValidationResult, ValidationError } from '@/types';

/**
 * Validates calculator inputs against field configurations
 */
export function validateInputs(
  inputs: CalculatorInputs,
  requiredFields: string[] = []
): ValidationResult {
  const errors: ValidationError[] = [];

  // Check required fields
  for (const field of requiredFields) {
    if (inputs[field] === undefined || inputs[field] === null || inputs[field] === '') {
      errors.push({
        message: `${field} is required`,
        field,
      });
    }
  }

  // Validate numeric fields
  Object.entries(inputs).forEach(([key, value]) => {
    if (typeof value === 'string' && !isNaN(Number(value)) === false && value !== '') {
      errors.push({
        message: `${key} must be a valid number`,
        field: key,
      });
    }
  });

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Format a number with appropriate decimal places and units
 */
export function formatResult(value: number, unit?: string, precision: number = 2): CalculationResult {
  // Handle very large or very small numbers
  let formattedValue: string;
  
  if (Math.abs(value) >= 1e6 || (Math.abs(value) <= 1e-3 && value !== 0)) {
    formattedValue = value.toExponential(precision);
  } else {
    formattedValue = value.toFixed(precision).replace(/\.00$/, '').replace(/(\.\d)0$/, '$1');
  }

  return {
    value,
    unit,
    formatted: unit ? `${formattedValue} ${unit}` : formattedValue,
  };
}

/**
 * Safe division with zero-division handling
 */
export function safeDivide(numerator: number, denominator: number, fallback: number = 0): number {
  if (denominator === 0 || isNaN(denominator) || !isFinite(denominator)) {
    return fallback;
  }
  return numerator / denominator;
}

/**
 * Calculate percentage
 */
export function calculatePercentage(part: number, whole: number): number {
  return safeDivide(part, whole, 0) * 100;
}

/**
 * Calculate compound interest
 */
export function calculateCompoundInterest(
  principal: number,
  rate: number,
  time: number,
  compoundingFrequency: number = 1
): number {
  return principal * Math.pow(1 + rate / compoundingFrequency, compoundingFrequency * time);
}

/**
 * Calculate simple interest
 */
export function calculateSimpleInterest(principal: number, rate: number, time: number): number {
  return principal * rate * time;
}

/**
 * Round number to specified decimal places
 */
export function roundToDecimals(value: number, decimals: number): number {
  const factor = Math.pow(10, decimals);
  return Math.round(value * factor) / factor;
}

/**
 * Clamp number between min and max values
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Calculate percentage change from old to new value
 */
export function calculatePercentageChange(oldValue: number, newValue: number): number {
  if (oldValue === 0) {
    return newValue === 0 ? 0 : 100;
  }
  return ((newValue - oldValue) / Math.abs(oldValue)) * 100;
}

/**
 * Calculate weighted average
 */
export function calculateWeightedAverage(values: number[], weights: number[]): number {
  if (values.length !== weights.length || values.length === 0) {
    return 0;
  }

  const totalWeight = weights.reduce((sum, weight) => sum + weight, 0);
  if (totalWeight === 0) return 0;

  const weightedSum = values.reduce((sum, value, index) => sum + value * weights[index], 0);
  return weightedSum / totalWeight;
}

/**
 * Calculate arithmetic mean
 */
export function calculateMean(values: number[]): number {
  if (values.length === 0) return 0;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

/**
 * Calculate geometric mean
 */
export function calculateGeometricMean(values: number[]): number {
  if (values.length === 0 || values.some(value => value <= 0)) return 0;
  
  const product = values.reduce((product, value) => product * value, 1);
  return Math.pow(product, 1 / values.length);
}

/**
 * Calculate standard deviation
 */
export function calculateStandardDeviation(values: number[], population: boolean = false): number {
  if (values.length === 0) return 0;
  
  const mean = calculateMean(values);
  const squaredDiffs = values.map(value => Math.pow(value - mean, 2));
  const variance = squaredDiffs.reduce((sum, diff) => sum + diff, 0) / (population ? values.length : values.length - 1);
  
  return Math.sqrt(variance);
}

