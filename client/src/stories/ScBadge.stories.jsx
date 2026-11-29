import React from 'react';

const ScBadge = ({ $tone = 'primary', children = 'Badge' }) => {
  const styles = {
    display: 'inline-flex',
    padding: '4px 10px',
    borderRadius: '999px',
    fontSize: '11px',
    fontWeight: 700,
    color: '#fff',
    margin: '4px',
    background:
      $tone === 'danger' ? '#c62828' :
      $tone === 'warning' ? '#f57c00' :
      $tone === 'secondary' ? '#0288d1' : '#388e3c',
  };
  return React.createElement('span', { style: styles }, children);
};

export default {
  title: 'UI/ScBadge',
  component: ScBadge,
  argTypes: {
    $tone: {
      control: { type: 'select' },
      options: ['primary', 'secondary', 'danger', 'warning'],
    },
    children: { control: 'text' },
  },
};

const Template = (args) => React.createElement(ScBadge, args);

export const Primary = Template.bind({});
Primary.args = { $tone: 'primary', children: 'Primary' };

export const Secondary = Template.bind({});
Secondary.args = { $tone: 'secondary', children: 'Secondary' };

export const Danger = Template.bind({});
Danger.args = { $tone: 'danger', children: 'Danger' };

export const Warning = Template.bind({});
Warning.args = { $tone: 'warning', children: 'Warning' };

export const AllTones = () =>
  React.createElement('div', null,
    React.createElement(ScBadge, { $tone: 'primary' }, 'Primary'),
    React.createElement(ScBadge, { $tone: 'secondary' }, 'Secondary'),
    React.createElement(ScBadge, { $tone: 'danger' }, 'Danger'),
    React.createElement(ScBadge, { $tone: 'warning' }, 'Warning'),
  );