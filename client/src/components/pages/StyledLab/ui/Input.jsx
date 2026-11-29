// client/src/components/pages/StyledLab/ui/Input.jsx
import styled, { css } from 'styled-components';

export const Input = styled.input.attrs(({ type = 'text' }) => ({ type }))`
  width: 100%;
  padding: ${({ theme }) => theme.spacingSm} ${({ theme }) => theme.spacingMd};
  border-radius: ${({ theme }) => theme.radiusMd};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
  font: inherit;
  transition: ${({ theme }) => theme.transition};

  &::placeholder { color: ${({ theme }) => theme.colors.textMuted}; }

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: 0 0 0 3px ${({ theme }) => theme.colors.primary}33;
  }

  ${({ $error, theme }) => $error && css`
    border-color: ${theme.colors.danger};
    &:focus { box-shadow: 0 0 0 3px ${theme.colors.danger}33; }
  `}
`;