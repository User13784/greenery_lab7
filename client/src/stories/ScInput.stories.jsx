import React from 'react';

const ScInput = ({ $error = false, placeholder = '' }) => {
  const styles = {
    width: '100%',
    maxWidth: '400px',
    padding: '8px 16px',
    borderRadius: '8px',
    border: `1px solid ${$error ? '#c62828' : '#c8e6c9'}`,
    background: '#fff',
    color: '#1a3a2a',
    fontSize: '14px',
  };
  return React.createElement('input', { style: styles, placeholder });
};

export default {
  title: 'UI/ScInput',
  component: ScInput,
  argTypes: {
    $error: { control: 'boolean' },
    placeholder: { control: 'text' },
  },
};

const Template = (args) => React.createElement(ScInput, args);

export const Default = Template.bind({});
Default.args = { placeholder: 'Введите текст...' };

export const WithError = Template.bind({});
WithError.args = { placeholder: 'Ошибка валидации', $error: true };