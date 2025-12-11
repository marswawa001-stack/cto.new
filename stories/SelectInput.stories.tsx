import type { Meta, StoryObj } from '@storybook/react';
import { SelectInput } from '../src/components/SelectInput';
import { SelectFieldConfig } from '../src/types';

const meta = {
  title: 'Components/FormControls/SelectInput',
  component: SelectInput,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A select input component with built-in validation, unit display, and accessibility features.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    value: {
      control: 'text',
      description: 'Current selected value',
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
} satisfies Meta<typeof SelectInput>;

export default meta;
type Story = StoryObj<typeof meta>;

const defaultConfig: SelectFieldConfig = {
  name: 'currency',
  label: 'Currency',
  description: 'Select your preferred currency',
  type: 'select',
  required: true,
  placeholder: 'Choose a currency',
  options: [
    { value: 'USD', label: 'US Dollar ($)' },
    { value: 'EUR', label: 'Euro (€)' },
    { value: 'GBP', label: 'British Pound (£)' },
    { value: 'JPY', label: 'Japanese Yen (¥)' },
  ],
  defaultValue: 'USD',
};

export const Default: Story = {
  args: {
    config: defaultConfig,
    value: 'USD',
    onChange: (value) => console.log('Value changed:', value),
  },
};

export const WithError: Story = {
  args: {
    config: defaultConfig,
    value: '',
    error: 'Please select a currency',
    onChange: (value) => console.log('Value changed:', value),
  },
};

export const WithoutPlaceholder: Story = {
  args: {
    config: { ...defaultConfig, placeholder: undefined },
    value: 'EUR',
    onChange: (value) => console.log('Value changed:', value),
  },
};

export const WithUnit: Story = {
  args: {
    config: {
      name: 'temperature',
      label: 'Temperature Unit',
      description: 'Choose temperature measurement unit',
      type: 'select',
      required: true,
      placeholder: 'Select unit',
      unit: '°',
      options: [
        { value: 'celsius', label: 'Celsius (°C)' },
        { value: 'fahrenheit', label: 'Fahrenheit (°F)' },
        { value: 'kelvin', label: 'Kelvin (K)' },
      ],
      defaultValue: 'celsius',
    },
    value: 'celsius',
    onChange: (value) => console.log('Value changed:', value),
  },
};

export const OptionalField: Story = {
  args: {
    config: {
      name: 'region',
      label: 'Region',
      description: 'Select your region (optional)',
      type: 'select',
      required: false,
      placeholder: 'Choose region',
      options: [
        { value: 'north', label: 'North' },
        { value: 'south', label: 'South' },
        { value: 'east', label: 'East' },
        { value: 'west', label: 'West' },
      ],
    },
    value: '',
    onChange: (value) => console.log('Value changed:', value),
  },
};

export const ManyOptions: Story = {
  args: {
    config: {
      name: 'country',
      label: 'Country',
      description: 'Select your country',
      type: 'select',
      required: true,
      placeholder: 'Choose a country',
      options: Array.from({ length: 20 }, (_, i) => ({
        value: `country-${i + 1}`,
        label: `Country ${i + 1}`,
      })),
      defaultValue: 'country-1',
    },
    value: 'country-1',
    onChange: (value) => console.log('Value changed:', value),
  },
};

export const NumericValues: Story = {
  args: {
    config: {
      name: 'level',
      label: 'Difficulty Level',
      description: 'Select difficulty level',
      type: 'select',
      required: true,
      placeholder: 'Choose level',
      options: [
        { value: 1, label: 'Beginner' },
        { value: 2, label: 'Intermediate' },
        { value: 3, label: 'Advanced' },
        { value: 4, label: 'Expert' },
      ],
      defaultValue: 1,
    },
    value: 1,
    onChange: (value) => console.log('Value changed:', value),
  },
};

export const WithCustomClassName: Story = {
  args: {
    config: defaultConfig,
    value: 'USD',
    className: 'border-2 border-green-300 bg-green-50',
    onChange: (value) => console.log('Value changed:', value),
  },
};