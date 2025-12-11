import type { Meta, StoryObj } from '@storybook/react';
import { ToggleGroup } from '../src/components/ToggleGroup';
import { ToggleFieldConfig } from '../src/types';

const meta = {
  title: 'Components/FormControls/ToggleGroup',
  component: ToggleGroup,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A toggle group component that renders as toggle switches for 2-3 options or radio buttons for more options. Includes built-in validation and accessibility features.',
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
} satisfies Meta<typeof ToggleGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

const defaultConfig: ToggleFieldConfig = {
  name: 'unitSystem',
  label: 'Unit System',
  description: 'Choose your preferred unit system',
  type: 'toggle',
  required: true,
  options: [
    { value: 'metric', label: 'Metric' },
    { value: 'imperial', label: 'Imperial' },
  ],
  defaultValue: 'metric',
};

export const Default: Story = {
  args: {
    config: defaultConfig,
    value: 'metric',
    onChange: (value) => console.log('Value changed:', value),
  },
};

export const WithError: Story = {
  args: {
    config: defaultConfig,
    value: '',
    error: 'Please select a unit system',
    onChange: (value) => console.log('Value changed:', value),
  },
};

export const ThreeOptions: Story = {
  args: {
    config: {
      name: 'calculationType',
      label: 'Calculation Type',
      description: 'Select the type of calculation to perform',
      type: 'toggle',
      required: true,
      options: [
        { value: 'simple', label: 'Simple Interest' },
        { value: 'compound', label: 'Compound Interest' },
        { value: 'continuous', label: 'Continuous Interest' },
      ],
      defaultValue: 'simple',
    },
    value: 'simple',
    onChange: (value) => console.log('Value changed:', value),
  },
};

export const WithUnit: Story = {
  args: {
    config: {
      name: 'timeZone',
      label: 'Time Zone',
      description: 'Select your preferred time zone',
      type: 'toggle',
      required: true,
      unit: 'UTC',
      options: [
        { value: 'pst', label: 'PST' },
        { value: 'est', label: 'EST' },
        { value: 'gmt', label: 'GMT' },
      ],
      defaultValue: 'est',
    },
    value: 'est',
    onChange: (value) => console.log('Value changed:', value),
  },
};

export const OptionalField: Story = {
  args: {
    config: {
      name: 'preference',
      label: 'Preference',
      description: 'Select your preference (optional)',
      type: 'toggle',
      required: false,
      options: [
        { value: 'option1', label: 'Option 1' },
        { value: 'option2', label: 'Option 2' },
      ],
    },
    value: '',
    onChange: (value) => console.log('Value changed:', value),
  },
};

export const ManyOptions: Story = {
  args: {
    config: {
      name: 'category',
      label: 'Category',
      description: 'Select a category',
      type: 'toggle',
      required: true,
      options: [
        { value: 'cat1', label: 'Category 1' },
        { value: 'cat2', label: 'Category 2' },
        { value: 'cat3', label: 'Category 3' },
        { value: 'cat4', label: 'Category 4' },
        { value: 'cat5', label: 'Category 5' },
      ],
      defaultValue: 'cat1',
    },
    value: 'cat1',
    onChange: (value) => console.log('Value changed:', value),
  },
};

export const NumericValues: Story = {
  args: {
    config: {
      name: 'priority',
      label: 'Priority Level',
      description: 'Set priority level',
      type: 'toggle',
      required: true,
      options: [
        { value: 1, label: 'Low' },
        { value: 2, label: 'Medium' },
        { value: 3, label: 'High' },
      ],
      defaultValue: 2,
    },
    value: 2,
    onChange: (value) => console.log('Value changed:', value),
  },
};

export const WithCustomClassName: Story = {
  args: {
    config: defaultConfig,
    value: 'metric',
    className: 'bg-purple-50 border-2 border-purple-200',
    onChange: (value) => console.log('Value changed:', value),
  },
};