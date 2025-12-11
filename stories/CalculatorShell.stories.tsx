import type { Meta, StoryObj } from '@storybook/react';
import { CalculatorShell } from '../src/components/CalculatorShell';

// Import example calculators to register them
import '../src/examples/simpleInterestCalculator';
import '../src/examples/bmiCalculator';

const meta = {
  title: 'Components/CalculatorShell',
  component: CalculatorShell,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A reusable CalculatorShell component that handles titles, descriptions, input forms, results panels, validation messaging, and responsive layout.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    slug: {
      control: 'select',
      options: ['simple-interest', 'bmi'],
      description: 'Calculator slug from registry',
    },
    responsive: {
      control: 'boolean',
      description: 'Enable responsive layout',
    },
    showValidation: {
      control: 'boolean',
      description: 'Show validation messages',
    },
  },
} satisfies Meta<typeof CalculatorShell>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SimpleInterestCalculator: Story = {
  args: {
    slug: 'simple-interest',
    responsive: true,
    showValidation: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Simple Interest Calculator showing basic number inputs with currency units and validation.',
      },
    },
  },
};

export const BMICalculator: Story = {
  args: {
    slug: 'bmi',
    responsive: true,
    showValidation: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'BMI Calculator showing multiple input types including number inputs and toggle groups.',
      },
    },
  },
};

export const NonResponsive: Story = {
  args: {
    slug: 'simple-interest',
    responsive: false,
    showValidation: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Non-responsive layout for fixed-width layouts.',
      },
    },
  },
};

export const WithoutValidation: Story = {
  args: {
    slug: 'simple-interest',
    responsive: true,
    showValidation: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Calculator shell without validation messages.',
      },
    },
  },
};

export const CustomClassName: Story = {
  args: {
    slug: 'simple-interest',
    responsive: true,
    showValidation: true,
    className: 'ring-2 ring-blue-500 ring-offset-4',
  },
  parameters: {
    docs: {
      description: {
        story: 'Calculator shell with custom CSS classes.',
      },
    },
  },
};

export const WithResultCallback: Story = {
  args: {
    slug: 'simple-interest',
    responsive: true,
    showValidation: true,
    onResult: (result) => {
      console.log('Calculation result:', result);
    },
  },
  parameters: {
    docs: {
      description: {
        story: 'Calculator shell with result callback function.',
      },
    },
  },
};