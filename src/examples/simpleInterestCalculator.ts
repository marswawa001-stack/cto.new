import { 
  CalculatorMetadata, 
  CalculatorInputs, 
  CalculationResult 
} from '@/types';
import { createCalculator, calculatorRegistry } from '@/lib/calculators';
import { calculateSimpleInterest, formatResult, validateInputs } from '@/utils/calculations';

const metadata: CalculatorMetadata = {
  slug: 'simple-interest',
  title: 'Simple Interest Calculator',
  description: 'Calculate simple interest earned on principal amount over time.',
  category: 'finance',
  tags: ['interest', 'finance', 'money'],
  fields: [
    {
      name: 'principal',
      label: 'Principal Amount',
      description: 'The initial amount of money invested or loaned',
      type: 'number',
      required: true,
      placeholder: '1000',
      unit: '$',
      min: 0,
      step: 0.01,
      defaultValue: 1000,
    },
    {
      name: 'rate',
      label: 'Annual Interest Rate',
      description: 'The annual interest rate as a percentage',
      type: 'number',
      required: true,
      placeholder: '5',
      unit: '%',
      min: 0,
      max: 100,
      step: 0.1,
      defaultValue: 5,
    },
    {
      name: 'time',
      label: 'Time Period',
      description: 'Duration in years',
      type: 'number',
      required: true,
      placeholder: '1',
      unit: 'years',
      min: 0,
      step: 0.1,
      defaultValue: 1,
    },
  ],
};

function computeSimpleInterest(inputs: CalculatorInputs): CalculationResult {
  const { principal, rate, time } = inputs;
  
  if (typeof principal !== 'number' || typeof rate !== 'number' || typeof time !== 'number') {
    throw new Error('All inputs must be valid numbers');
  }

  const interest = calculateSimpleInterest(principal, rate / 100, time); // Convert percentage to decimal
  const totalAmount = principal + interest;

  return {
    value: interest,
    unit: '$',
    formatted: `$${interest.toFixed(2)}`,
  };
}

export const simpleInterestCalculator = createCalculator('simple-interest', metadata, computeSimpleInterest);

// Auto-register the calculator
calculatorRegistry.register(simpleInterestCalculator);

export default simpleInterestCalculator;

