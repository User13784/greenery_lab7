// client/src/components/pages/StyledLab/FormDemo.jsx
import React, { useState } from 'react';
import styled from 'styled-components';
import { Card } from './ui/Card';
import { Input } from './ui/Input';
import { Button } from './ui/Button';
import { Text } from './ui/Text';

const Field = styled.div`
  display: flex; flex-direction: column; gap: ${({ theme }) => theme.spacingXs};
  margin-bottom: ${({ theme }) => theme.spacingMd};
`;

const Error = styled(Text)`
  color: ${({ theme }) => theme.colors.danger};
`;

export const FormDemo = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const invalid = email.length > 0 && !/^\S+@\S+\.\S+$/.test(email);

  const submit = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 1200);
  };

  return (
    <Card $elevation="high">
      <Text $bold $size="lg">Форма (динамические props)</Text>
      <Field>
        <Input
          placeholder="you@example.com"
          $error={invalid}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        {invalid && <Error $size="sm">Некорректный email</Error>}
      </Field>
      <Button $variant="primary" $loading={loading} onClick={submit}>Отправить</Button>
      <Button $variant="ghost" onClick={() => setEmail('')}>Сброс</Button>
      <Button $variant="danger" disabled>Удалить (disabled)</Button>
    </Card>
  );
};