import React from 'react';
import { ScButton } from '../components/pages/StyledLab';

export default {
  title: 'UI/ScButton',
  component: ScButton,
  argTypes: {
    $variant: {
      control: { type: 'select' },
      options: ['primary', 'secondary', 'danger', 'ghost'],
    },
    $size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
    },
    $loading: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
};

const Template = (args) => <ScButton {...args}>Кнопка</ScButton>;

export const Primary = Template.bind({});
Primary.args = { $variant: 'primary', children: 'Primary' };

export const Secondary = Template.bind({});
Secondary.args = { $variant: 'secondary', children: 'Secondary' };

export const Danger = Template.bind({});
Danger.args = { $variant: 'danger', children: 'Danger' };

export const Ghost = Template.bind({});
Ghost.args = { $variant: 'ghost', children: 'Ghost' };

export const Disabled = Template.bind({});
Disabled.args = { disabled: true, children: 'Disabled' };

export const Loading = Template.bind({});
Loading.args = { $loading: true, children: 'Loading' };

export const AllVariants = () => (
  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
    <ScButton $variant="primary">Primary</ScButton>
    <ScButton $variant="secondary">Secondary</ScButton>
    <ScButton $variant="danger">Danger</ScButton>
    <ScButton $variant="ghost">Ghost</ScButton>
    <ScButton disabled>Disabled</ScButton>
    <ScButton $loading>Loading</ScButton>
  </div>
);