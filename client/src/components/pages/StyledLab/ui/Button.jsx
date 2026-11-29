// client/src/components/pages/StyledLab/ui/Button.jsx
import styled, { css, keyframes } from 'styled-components';

const spin = keyframes`to { transform: rotate(360deg); }`;

export const Button = styled.button.attrs({ type: 'button' })`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacingSm};
  border: none;
  border-radius: ${({ theme }) => theme.radiusMd};
  font-weight: 600;
  cursor: pointer;
  transition: ${({ theme }) => theme.transition};

  padding: ${({ $size, theme }) =>
    $size === 'sm' ? `${theme.spacingXs} ${theme.spacingSm}` :
    $size === 'lg' ? `${theme.spacingMd} ${theme.spacingLg}` :
    `${theme.spacingSm} ${theme.spacingMd}`};

  font-size: ${({ $size, theme }) =>
    $size === 'sm' ? theme.fontSizeSm :
    $size === 'lg' ? theme.fontSizeLg : theme.fontSizeBase};

  background: ${({ $variant, theme }) =>
    $variant === 'danger'  ? theme.colors.danger :
    $variant === 'secondary' ? theme.colors.secondary :
    $variant === 'ghost'   ? 'transparent' : theme.colors.primary};

  color: ${({ $variant, theme }) =>
    $variant === 'ghost' ? theme.colors.primary : '#fff'};

  ${({ $variant, theme }) => $variant === 'ghost' && css`
    border: 1px solid ${theme.colors.border};
    background: ${theme.colors.surface};
  `}

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: ${({ theme }) => theme.colors.shadow};
    ${({ $variant, theme }) => $variant === 'primary' && css`
      background: ${theme.colors.primaryHover};
    `}
  }

  &:active:not(:disabled) { transform: translateY(0); }

  &:disabled { opacity: 0.5; cursor: not-allowed; }

  ${({ $loading }) => $loading && css`
    position: relative; color: transparent !important;
    &::after {
      content: ''; position: absolute; width: 18px; height: 18px;
      border: 2px solid rgba(255,255,255,0.4); border-top-color: #fff;
      border-radius: 50%; animation: ${spin} 0.7s linear infinite;
    }
  `}
`;