import React from 'react';

const ScButton = ({ $variant = 'primary', disabled = false, children = 'Кнопка' }) => {
  const styles = {
    padding: '8px 16px',
    border: $variant === 'ghost' ? '1px solid #c8e6c9' : 'none',
    borderRadius: '8px',
    fontWeight: 600,
    cursor: disabled ? 'not-allowed' : 'pointer',
    fontSize: '14px',
    margin: '4px',
    background:
      $variant === 'danger' ? '#c62828' :
      $variant === 'secondary' ? '#0288d1' :
      $variant === 'ghost' ? 'transparent' : '#2e7d32',
    color: $variant === 'ghost' ? '#2e7d32' : '#fff',
    opacity: disabled ? 0.5 : 1,
  };
  return React.createElement('button', { style: styles, disabled }, children);
};

export default {
  title: 'UI/ScButton',
  component: ScButton,
  argTypes: {
    $variant: {
      control: { type: 'select' },
      options: ['primary', 'secondary', 'danger', 'ghost'],
    },
    disabled: { control: 'boolean' },
    children: { control: 'text' },
  },
};

const Template = (args) => React.createElement(ScButton, args);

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

export const AllVariants = () =>
  React.createElement('div', null,
    React.createElement(ScButton, { $variant: 'primary' }, 'Primary'),
    React.createElement(ScButton, { $variant: 'secondary' }, 'Secondary'),
    React.createElement(ScButton, { $variant: 'danger' }, 'Danger'),
    React.createElement(ScButton, { $variant: 'ghost' }, 'Ghost'),
    React.createElement(ScButton, { disabled: true }, 'Disabled'),
  );