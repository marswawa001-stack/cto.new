import type { Meta, StoryObj } from '@storybook/react';
import { NumberInput } from '../src/components/NumberInput';
import { NumberFieldConfig } from '../src/types';

const meta = {
  title: 'Components/FormControls/NumberInput',
  component: NumberInput,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A number input component with built-in validation, unit display, and accessibility features.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    value: {
      control: 'text',
      description: 'Current input value',
    },
    error: {
      control: 'text',
      description: 'Error message to display',
    },
    className: {
      control: 'text',
      description: 'Additional CSS classes',
    },
  },
} satisfies Meta<typeof NumberInput>;

export default meta;
type Story = StoryObj<typeof meta>;

const defaultConfig: NumberFieldConfig = {
  name: 'amount',
  label: 'Amount',
  description: 'Enter an amount',
  type: 'number',
  required: true,
  placeholder: '1000',
  unit: '$',
  min: 0,
  step: 0.01,
  defaultValue: 1000,
};

export const Default: Story = {
  args: {
    config: defaultConfig,
    value: '1000',
    onChange: (value) => console.log('Value changed:', value),
  },
};

export const WithError: Story = {
  args: {
    config: defaultConfig,
    value: 'invalid',
    error: 'Please enter a valid number',
    onChange: (value) => console.log('Value changed:', value),
  },
};

export const WithoutUnit: Story = {
  args: {
    config: { ...defaultConfig, unit: undefined },
    value: '100',
    onChange: (value) => console.log('Value changed:', value),
  },
};

export const PercentageInput: Story = {
  args: {
    config: {
      name: 'rate',
      label: 'Interest Rate',
      description: 'Annual interest rate as percentage',
      type: 'number',
      required: true,
      placeholder: '5',
      unit: '%',
      min: 0,
      max: 100,
      step: 0.1,
      defaultValue: 5,
    },
    value: '5',
    onChange: (value) => console.log('Value changed:', value),
  },
};

export const OptionalField: Story = {
  args: {
    config: {
      name: 'optional',
      label: 'Optional Field',
      description: 'This field is not required',
      type: 'number',
      required: false,
      placeholder: 'Enter value',
    },
    value: '',
    onChange: (value) => console.log('Value changed:', value),
  },
};

export const WithCustomClassName: Story = {
  args: {
    config: defaultConfig,
    value: '1000',
    className: 'border-2 border-blue-300 bg-blue-50',
    onChange: (value) => console.log('Value changed:', value),
  },
};

export const LargeValue: Story = {
  args: {
    config: defaultConfig,
    value: '999999.99',
    onChange: (value) => console.log('Value changed:', value),
  },
};

export const VerySmallValue: Story = {
  args: {
    config: defaultConfig,
    value: '0.01',
    onChange: (value) => console.log('Value changed:', value),
  },
};