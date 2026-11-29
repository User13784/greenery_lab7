import React from 'react';
import { ScBadge } from '../components/pages/StyledLab';

export default {
  title: 'UI/ScBadge',
  component: ScBadge,
  argTypes: {
    $tone: {
      control: { type: 'select' },
      options: ['primary', 'secondary', 'danger', 'warning'],
    },
  },
};

const Template = (args) => <ScBadge {...args}>Badge</ScBadge>;

export const Primary = Template.bind({});
Primary.args = { $tone: 'primary', children: 'Primary' };

export const Secondary = Template.bind({});
Secondary.args = { $tone: 'secondary', children: 'Secondary' };

export const Danger = Template.bind({});
Danger.args = { $tone: 'danger', children: 'Danger' };

export const Warning = Template.bind({});
Warning.args = { $tone: 'warning', children: 'Warning' };

export const AllTones = () => (
  <div style={{ display: 'flex', gap: '8px' }}>
    <ScBadge $tone="primary">Primary</ScBadge>
    <ScBadge $tone="secondary">Secondary</ScBadge>
    <ScBadge $tone="danger">Danger</ScBadge>
    <ScBadge $tone="warning">Warning</ScBadge>
  </div>
);