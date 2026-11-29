import React from 'react';
import { ScInput } from '../components/pages/StyledLab';

export default {
  title: 'UI/ScInput',
  component: ScInput,
  argTypes: {
    $error: { control: 'boolean' },
    placeholder: { control: 'text' },
  },
};

const Template = (args) => <ScInput {...args} />;

export const Default = Template.bind({});
Default.args = { placeholder: 'Введите текст...' };

export const WithError = Template.bind({});
WithError.args = { placeholder: 'Ошибка валидации', $error: true };