# Calculator Framework

A comprehensive, reusable calculator framework built with React and TypeScript. This framework provides a complete solution for creating interactive calculators with form inputs, validation, unit conversions, and responsive layouts.

## Features

### 🧮 Core Components
- **CalculatorShell**: Main container component that orchestrates form inputs, validation, and results display
- **NumberInput**: Input component for numeric values with units, validation, and accessibility
- **SelectInput**: Dropdown component for selecting from predefined options
- **ToggleGroup**: Component that renders as toggle switches (2-3 options) or radio buttons (4+ options)

### 🔧 Framework Features
- **Registry System**: Centralized calculator registry for easy management and discovery
- **Type Safety**: Full TypeScript support with comprehensive type definitions
- **Validation**: Built-in input validation with error messaging
- **Unit Conversion**: Comprehensive unit conversion utilities for length, weight, temperature, area, volume, and time
- **Responsive Design**: Mobile-first responsive layouts with Tailwind CSS
- **Accessibility**: Full ARIA support and keyboard navigation

### 🧪 Testing & Development
- **Comprehensive Unit Tests**: Jest tests for calculation utilities and unit conversions
- **Storybook Documentation**: Interactive component documentation and examples
- **Example Calculators**: Pre-built calculators (Simple Interest, BMI) demonstrating best practices

## Installation

```bash
# Install dependencies
npm install

# Build the project
npm run build

# Run tests
npm test

# Start Storybook for development
npm run storybook
```

## Quick Start

### 1. Creating a New Calculator

```typescript
import { 
  CalculatorMetadata, 
  CalculatorInputs, 
  CalculationResult,
  createCalculator,
  calculatorRegistry 
} from 'calculator-framework';

// Define your calculator metadata
const metadata: CalculatorMetadata = {
  slug: 'my-calculator',
  title: 'My Calculator',
  description: 'A brief description of what this calculator does',
  category: 'utilities',
  tags: ['math', 'conversion'],
  fields: [
    {
      name: 'inputValue',
      label: 'Input Value',
      description: 'Enter a number to calculate',
      type: 'number',
      required: true,
      placeholder: '100',
      unit: 'kg',
      min: 0,
      max: 1000,
      step: 0.1,
      defaultValue: 100,
    },
    {
      name: 'calculationType',
      label: 'Calculation Type',
      type: 'select',
      required: true,
      options: [
        { value: 'double', label: 'Double the value' },
        { value: 'square', label: 'Square the value' },
      ],
      defaultValue: 'double',
    },
  ],
};

// Define your calculation function
function computeMyCalculator(inputs: CalculatorInputs): CalculationResult {
  const { inputValue, calculationType } = inputs;
  
  if (typeof inputValue !== 'number') {
    throw new Error('Input value must be a number');
  }

  let result: number;
  switch (calculationType) {
    case 'double':
      result = inputValue * 2;
      break;
    case 'square':
      result = inputValue * inputValue;
      break;
    default:
      throw new Error('Invalid calculation type');
  }

  return {
    value: result,
    unit: 'kg',
    formatted: `${result.toFixed(2)} kg`,
  };
}

// Create and register the calculator
const myCalculator = createCalculator('my-calculator', metadata, computeMyCalculator);
calculatorRegistry.register(myCalculator);
```

### 2. Using CalculatorShell Component

```tsx
import React from 'react';
import { CalculatorShell } from 'calculator-framework';
import './examples/myCalculator'; // This registers the calculator

const MyCalculatorPage: React.FC = () => {
  const handleResult = (result) => {
    console.log('Calculation result:', result);
    // Do something with the result
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <CalculatorShell 
        slug="my-calculator"
        onResult={handleResult}
        showValidation={true}
        responsive={true}
        className="max-w-4xl mx-auto"
      />
    </div>
  );
};

export default MyCalculatorPage;
```

### 3. Using Individual Form Components

```tsx
import React, { useState } from 'react';
import { NumberInput, SelectInput, ToggleGroup } from 'calculator-framework';

const CustomForm: React.FC = () => {
  const [formData, setFormData] = useState({
    amount: '100',
    currency: 'USD',
    type: 'investment'
  });

  return (
    <form className="space-y-6">
      <NumberInput
        config={{
          name: 'amount',
          label: 'Amount',
          type: 'number',
          required: true,
          unit: '$',
          min: 0,
          step: 0.01,
        }}
        value={formData.amount}
        onChange={(value) => setFormData(prev => ({ ...prev, amount: value }))}
      />
      
      <SelectInput
        config={{
          name: 'currency',
          label: 'Currency',
          type: 'select',
          required: true,
          options: [
            { value: 'USD', label: 'US Dollar' },
            { value: 'EUR', label: 'Euro' },
            { value: 'GBP', label: 'British Pound' },
          ],
        }}
        value={formData.currency}
        onChange={(value) => setFormData(prev => ({ ...prev, currency: value }))}
      />
      
      <ToggleGroup
        config={{
          name: 'type',
          label: 'Transaction Type',
          type: 'toggle',
          required: true,
          options: [
            { value: 'investment', label: 'Investment' },
            { value: 'expense', label: 'Expense' },
          ],
        }}
        value={formData.type}
        onChange={(value) => setFormData(prev => ({ ...prev, type: value }))}
      />
    </form>
  );
};
```

## Available Components

### CalculatorShell

The main component that provides a complete calculator interface.

**Props:**
- `slug` (string): Calculator identifier from the registry
- `className` (string): Additional CSS classes
- `onResult` (function): Callback when calculation is performed
- `showValidation` (boolean): Show validation error messages
- `responsive` (boolean): Enable responsive layout

### Form Controls

#### NumberInput
For numeric input with units and validation.

**Props:**
- `config` (NumberFieldConfig): Field configuration
- `value` (string): Current value
- `onChange` (function): Value change handler
- `error` (string): Error message to display
- `className` (string): Additional CSS classes

#### SelectInput
For dropdown selection from predefined options.

**Props:**
- `config` (SelectFieldConfig): Field configuration
- `value` (string | number): Current value
- `onChange` (function): Value change handler
- `error` (string): Error message to display
- `className` (string): Additional CSS classes

#### ToggleGroup
For binary/ternary choices (renders as toggles or radio buttons).

**Props:**
- `config` (ToggleFieldConfig): Field configuration
- `value` (string | number): Current value
- `onChange` (function): Value change handler
- `error` (string): Error message to display
- `className` (string): Additional CSS classes

## Calculator Registry

The registry system allows for easy management of calculators:

```typescript
import { calculatorRegistry } from 'calculator-framework';

// Register a calculator
calculatorRegistry.register(myCalculator);

// Get all calculators
const allCalculators = calculatorRegistry.getAll();

// Get calculator by slug
const calculator = calculatorRegistry.get('my-calculator');

// Search calculators
const financeCalculators = calculatorRegistry.search('interest');

// Get by category
const financeCalcs = calculatorRegistry.getByCategory('finance');

// Execute calculation
const result = calculatorRegistry.compute('my-calculator', { inputValue: 100 });

// Get required fields
const requiredFields = calculatorRegistry.getRequiredFields('my-calculator');
```

## Unit Conversion

Comprehensive unit conversion utilities:

```typescript
import { 
  convertUnit, 
  getUnitsByType, 
  lengthUnits, 
  temperatureUnits,
  areUnitsCompatible 
} from 'calculator-framework';

// Convert between compatible units
const result = convertUnit(100, 'cm', 'm', 'length'); // Returns 1
const fahrenheit = convertUnit(0, '°C', '°F', 'temperature'); // Returns 32

// Get available units
const lengthOptions = getUnitsByType('length');

// Check compatibility
const canConvert = areUnitsCompatible('m', 'ft'); // Returns true
```

## Calculation Utilities

Built-in mathematical utilities:

```typescript
import { 
  calculateSimpleInterest,
  calculateCompoundInterest,
  calculatePercentage,
  calculateMean,
  calculateStandardDeviation,
  safeDivide,
  roundToDecimals,
  clamp
} from 'calculator-framework';

// Financial calculations
const simpleInterest = calculateSimpleInterest(1000, 0.05, 2); // $100
const compoundInterest = calculateCompoundInterest(1000, 0.05, 2, 4); // Quarterly

// Statistical functions
const average = calculateMean([1, 2, 3, 4, 5]); // 3
const stdDev = calculateStandardDeviation([1, 2, 3, 4, 5]); // ~1.58

// Utility functions
const percentage = calculatePercentage(25, 100); // 25
const rounded = roundToDecimals(123.456, 2); // 123.46
const clamped = clamp(150, 0, 100); // 100
```

## Field Configuration

### Number Field
```typescript
{
  name: 'amount',
  label: 'Amount',
  description: 'Enter the amount',
  type: 'number',
  required: true,
  placeholder: '0',
  unit: '$',
  min: 0,
  max: 10000,
  step: 0.01,
  defaultValue: 100,
}
```

### Select Field
```typescript
{
  name: 'currency',
  label: 'Currency',
  type: 'select',
  required: true,
  placeholder: 'Select currency',
  options: [
    { value: 'USD', label: 'US Dollar' },
    { value: 'EUR', label: 'Euro' },
  ],
  defaultValue: 'USD',
}
```

### Toggle Field
```typescript
{
  name: 'calculationType',
  label: 'Calculation Type',
  type: 'toggle',
  required: true,
  options: [
    { value: 'simple', label: 'Simple' },
    { value: 'complex', label: 'Complex' },
  ],
  defaultValue: 'simple',
}
```

## Example Calculators

The framework includes example calculators:

### Simple Interest Calculator
- Demonstrates basic number inputs
- Shows currency unit handling
- Financial calculation example

### BMI Calculator
- Demonstrates multiple input types
- Shows toggle group usage
- Multiple result handling

View the examples in `src/examples/` directory.

## Testing

The framework includes comprehensive unit tests:

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm test -- --coverage
```

Test files:
- `tests/calculations.test.ts` - Mathematical utilities
- `tests/units.test.ts` - Unit conversion utilities

## Storybook Documentation

Interactive component documentation:

```bash
# Start Storybook
npm run storybook

# Build static Storybook
npm run build-storybook
```

Browse components at `http://localhost:6006`

## Customization

### CSS Classes
The framework uses Tailwind CSS classes. You can customize by:

1. Override CSS classes in your stylesheet
2. Pass custom `className` props to components
3. Extend Tailwind configuration

### Theme Customization
Modify `src/index.css` to customize:
- Color schemes
- Typography
- Spacing
- Component styles

### Adding New Unit Types
Extend the unit system by:

1. Add units to the appropriate registry in `src/utils/units.ts`
2. Update type definitions in `src/types/index.ts`
3. Add conversion logic if needed

## Development

### Project Structure
```
src/
├── components/          # React components
│   ├── CalculatorShell.tsx
│   ├── NumberInput.tsx
│   ├── SelectInput.tsx
│   └── ToggleGroup.tsx
├── examples/           # Example calculators
├── hooks/              # Custom React hooks
├── lib/                # Core library
│   └── calculators.ts  # Calculator registry
├── types/              # TypeScript definitions
├── utils/              # Utility functions
│   ├── calculations.ts
│   └── units.ts
└── index.ts            # Main export
```

### Available Scripts
- `npm run build` - Build TypeScript
- `npm run dev` - Build in watch mode
- `npm test` - Run tests
- `npm run storybook` - Start Storybook
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

## License

MIT License - see LICENSE file for details.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Add tests for new functionality
4. Ensure all tests pass
5. Submit a pull request

## Demo

Open `demo.html` in your browser to see a live demonstration of the calculator framework with example calculators.

---

Built with ❤️ using React, TypeScript, and Tailwind CSS.