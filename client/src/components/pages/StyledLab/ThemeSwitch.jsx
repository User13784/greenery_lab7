// client/src/components/pages/StyledLab/ThemeSwitch.jsx
import React from 'react';
import styled, { keyframes } from 'styled-components';

const wiggle = keyframes`
  0%,100% { transform: rotate(0); } 25% { transform: rotate(-14deg); } 75% { transform: rotate(14deg); }
`;

const Switch = styled.button.attrs({ type: 'button' })`
  display: inline-flex; align-items: center; gap: ${({ theme }) => theme.spacingSm};
  padding: ${({ theme }) => theme.spacingSm} ${({ theme }) => theme.spacingMd};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radiusPill};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
  cursor: pointer; transition: ${({ theme }) => theme.transition};
  &:hover span { animation: ${wiggle} 0.5s ease-in-out; }
`;

export const ThemeSwitch = ({ mode, onToggle }) => (
  <Switch onClick={onToggle}>
    <span role="img" aria-hidden="true">{mode === 'dark' ? '☀️' : '🌙'}</span>
    {mode === 'dark' ? 'Светлая' : 'Тёмная'}
  </Switch>
);