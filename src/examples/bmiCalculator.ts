import { 
  CalculatorMetadata, 
  CalculatorInputs, 
  CalculationResult 
} from '@/types';
import { createCalculator, calculatorRegistry } from '@/lib/calculators';
import { convertUnit } from '@/utils/units';

const metadata: CalculatorMetadata = {
  slug: 'bmi',
  title: 'BMI Calculator',
  description: 'Calculate Body Mass Index (BMI) and determine weight category.',
  category: 'health',
  tags: ['health', 'bmi', 'weight'],
  fields: [
    {
      name: 'height',
      label: 'Height',
      description: 'Your height',
      type: 'number',
      required: true,
      placeholder: '170',
      unit: 'cm',
      min: 50,
      max: 300,
      step: 0.1,
      defaultValue: 170,
    },
    {
      name: 'weight',
      label: 'Weight',
      description: 'Your weight',
      type: 'number',
      required: true,
      placeholder: '70',
      unit: 'kg',
      min: 10,
      max: 500,
      step: 0.1,
      defaultValue: 70,
    },
    {
      name: 'unitSystem',
      label: 'Unit System',
      description: 'Choose your preferred unit system',
      type: 'toggle',
      required: true,
      options: [
        { value: 'metric', label: 'Metric (kg, cm)' },
        { value: 'imperial', label: 'Imperial (lb, ft+in)' },
      ],
      defaultValue: 'metric',
    },
  ],
};

function computeBMI(inputs: CalculatorInputs): CalculationResult[] {
  const { height, weight, unitSystem } = inputs;
  
  if (typeof height !== 'number' || typeof weight !== 'number') {
    throw new Error('Height and weight must be valid numbers');
  }

  let heightInMeters: number;
  let weightInKg: number;

  if (unitSystem === 'imperial') {
    // For imperial, height is expected in feet and weight in pounds
    // This is a simplified version - in reality you'd need separate fields for feet and inches
    heightInMeters = height * 0.3048; // Convert feet to meters
    weightInKg = weight * 0.453592;   // Convert pounds to kg
  } else {
    heightInMeters = height / 100; // Convert cm to meters
    weightInKg = weight;
  }

  const bmi = weightInKg / (heightInMeters * heightInMeters);
  
  let category: string;
  if (bmi < 18.5) category = 'Underweight';
  else if (bmi < 25) category = 'Normal weight';
  else if (bmi < 30) category = 'Overweight';
  else category = 'Obese';

  return [
    {
      value: bmi,
      formatted: `BMI: ${bmi.toFixed(1)}`,
    },
    {
      value: 0,
      formatted: `Category: ${category}`,
    },
  ];
}

export const bmiCalculator = createCalculator('bmi', metadata, computeBMI);

// Auto-register the calculator
calculatorRegistry.register(bmiCalculator);

export default bmiCalculator;

