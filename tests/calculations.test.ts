import {
  validateInputs,
  formatResult,
  safeDivide,
  calculatePercentage,
  calculateCompoundInterest,
  calculateSimpleInterest,
  roundToDecimals,
  clamp,
  calculatePercentageChange,
  calculateWeightedAverage,
  calculateMean,
  calculateGeometricMean,
  calculateStandardDeviation,
} from '@/utils/calculations';

describe('Calculation Utilities', () => {
  describe('validateInputs', () => {
    it('should validate required fields', () => {
      const result = validateInputs({}, ['name', 'age']);
      expect(result.isValid).toBe(false);
      expect(result.errors).toHaveLength(2);
      expect(result.errors[0].field).toBe('name');
      expect(result.errors[1].field).toBe('age');
    });

    it('should pass validation when all required fields are provided', () => {
      const result = validateInputs({ name: 'John', age: '25' }, ['name', 'age']);
      expect(result.isValid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    it('should validate numeric fields', () => {
      const result = validateInputs({ age: 'invalid' });
      expect(result.isValid).toBe(false);
      expect(result.errors).toHaveLength(1);
      expect(result.errors[0].field).toBe('age');
    });

    it('should accept valid numbers', () => {
      const result = validateInputs({ age: '25', height: '5.8' });
      expect(result.isValid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });
  });

  describe('formatResult', () => {
    it('should format numbers with units', () => {
      const result = formatResult(123.456, 'kg');
      expect(result.value).toBe(123.456);
      expect(result.unit).toBe('kg');
      expect(result.formatted).toBe('123.46 kg');
    });

    it('should handle very large numbers with exponential notation', () => {
      const result = formatResult(1234567890, 'm');
      expect(result.formatted).toContain('e+');
    });

    it('should handle very small numbers with exponential notation', () => {
      const result = formatResult(0.000001, 's');
      expect(result.formatted).toContain('e-');
    });

    it('should remove trailing zeros', () => {
      const result = formatResult(100.0, '$');
      expect(result.formatted).toBe('100 $');
    });

    it('should remove trailing zeros for decimals', () => {
      const result = formatResult(100.50, '$');
      expect(result.formatted).toBe('100.5 $');
    });
  });

  describe('safeDivide', () => {
    it('should divide numbers correctly', () => {
      expect(safeDivide(10, 2)).toBe(5);
      expect(safeDivide(10, 3)).toBeCloseTo(3.333, 2);
    });

    it('should handle division by zero', () => {
      expect(safeDivide(10, 0)).toBe(0);
      expect(safeDivide(10, 0, 999)).toBe(999);
    });

    it('should handle NaN and Infinity', () => {
      expect(safeDivide(10, NaN)).toBe(0);
      expect(safeDivide(10, Infinity)).toBe(0);
    });
  });

  describe('calculatePercentage', () => {
    it('should calculate percentage correctly', () => {
      expect(calculatePercentage(25, 100)).toBe(25);
      expect(calculatePercentage(1, 3)).toBeCloseTo(33.33, 2);
    });

    it('should handle division by zero', () => {
      expect(calculatePercentage(25, 0)).toBe(0);
    });
  });

  describe('calculateSimpleInterest', () => {
    it('should calculate simple interest correctly', () => {
      const result = calculateSimpleInterest(1000, 0.05, 2);
      expect(result).toBe(100); // 1000 * 0.05 * 2
    });

    it('should handle zero values', () => {
      expect(calculateSimpleInterest(0, 0.05, 2)).toBe(0);
      expect(calculateSimpleInterest(1000, 0, 2)).toBe(0);
      expect(calculateSimpleInterest(1000, 0.05, 0)).toBe(0);
    });
  });

  describe('calculateCompoundInterest', () => {
    it('should calculate compound interest correctly', () => {
      const result = calculateCompoundInterest(1000, 0.05, 2, 1);
      expect(result).toBeCloseTo(1102.5, 1); // 1000 * (1 + 0.05/1)^(1*2)
    });

    it('should handle quarterly compounding', () => {
      const result = calculateCompoundInterest(1000, 0.05, 1, 4);
      expect(result).toBeGreaterThan(1051); // Should be more than simple interest
    });

    it('should handle zero values', () => {
      expect(calculateCompoundInterest(0, 0.05, 2, 1)).toBe(0);
    });
  });

  describe('roundToDecimals', () => {
    it('should round to specified decimal places', () => {
      expect(roundToDecimals(123.456, 2)).toBe(123.46);
      expect(roundToDecimals(123.456, 0)).toBe(123);
      expect(roundToDecimals(123.456, 4)).toBe(123.456);
    });

    it('should handle negative numbers', () => {
      expect(roundToDecimals(-123.456, 2)).toBe(-123.46);
    });
  });

  describe('clamp', () => {
    it('should clamp values within range', () => {
      expect(clamp(5, 0, 10)).toBe(5);
      expect(clamp(-5, 0, 10)).toBe(0);
      expect(clamp(15, 0, 10)).toBe(10);
    });

    it('should handle equal min and max', () => {
      expect(clamp(5, 5, 5)).toBe(5);
      expect(clamp(10, 5, 5)).toBe(5);
    });
  });

  describe('calculatePercentageChange', () => {
    it('should calculate percentage change correctly', () => {
      expect(calculatePercentageChange(100, 120)).toBe(20);
      expect(calculatePercentageChange(100, 80)).toBe(-20);
    });

    it('should handle division by zero', () => {
      expect(calculatePercentageChange(0, 100)).toBe(100);
      expect(calculatePercentageChange(0, 0)).toBe(0);
    });
  });

  describe('calculateWeightedAverage', () => {
    it('should calculate weighted average correctly', () => {
      const values = [10, 20, 30];
      const weights = [1, 1, 1];
      expect(calculateWeightedAverage(values, weights)).toBe(20);
    });

    it('should handle different weights', () => {
      const values = [10, 20, 30];
      const weights = [1, 2, 3]; // Weighted average = (10*1 + 20*2 + 30*3) / (1+2+3) = 140/6
      expect(calculateWeightedAverage(values, weights)).toBeCloseTo(23.33, 2);
    });

    it('should handle edge cases', () => {
      expect(calculateWeightedAverage([], [])).toBe(0);
      expect(calculateWeightedAverage([10], [0])).toBe(0);
      expect(calculateWeightedAverage([10, 20], [1])).toBe(0); // Different lengths
    });
  });

  describe('calculateMean', () => {
    it('should calculate arithmetic mean correctly', () => {
      expect(calculateMean([1, 2, 3, 4, 5])).toBe(3);
      expect(calculateMean([10, 20])).toBe(15);
    });

    it('should handle single value', () => {
      expect(calculateMean([42])).toBe(42);
    });

    it('should handle empty array', () => {
      expect(calculateMean([])).toBe(0);
    });
  });

  describe('calculateGeometricMean', () => {
    it('should calculate geometric mean correctly', () => {
      expect(calculateGeometricMean([2, 8])).toBe(4); // √(2*8) = √16 = 4
      expect(calculateGeometricMean([1, 2, 4, 8])).toBe(3.36); // 16^(1/4) ≈ 3.36
    });

    it('should handle single value', () => {
      expect(calculateGeometricMean([16])).toBe(16);
    });

    it('should handle empty array', () => {
      expect(calculateGeometricMean([])).toBe(0);
    });

    it('should handle zero or negative values', () => {
      expect(calculateGeometricMean([0, 1, 2])).toBe(0);
      expect(calculateGeometricMean([-1, 1, 2])).toBe(0);
    });
  });

  describe('calculateStandardDeviation', () => {
    it('should calculate sample standard deviation correctly', () => {
      const values = [2, 4, 4, 4, 5, 5, 7, 9];
      const result = calculateStandardDeviation(values, false);
      expect(result).toBeCloseTo(2.14, 2);
    });

    it('should calculate population standard deviation correctly', () => {
      const values = [2, 4, 4, 4, 5, 5, 7, 9];
      const result = calculateStandardDeviation(values, true);
      expect(result).toBeCloseTo(2, 2);
    });

    it('should handle empty array', () => {
      expect(calculateStandardDeviation([])).toBe(0);
    });

    it('should handle single value', () => {
      expect(calculateStandardDeviation([5])).toBe(0);
    });
  });
});

