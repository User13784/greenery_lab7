// client/src/components/pages/StyledLab/ui/Card.jsx
import styled, { css } from 'styled-components';

export const Card = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radiusMd};
  padding: ${({ theme }) => theme.spacingLg};
  box-shadow: ${({ $elevation, theme }) =>
    $elevation === 'high' ? `0 12px 32px rgba(0,0,0,0.18)` : theme.colors.shadow};

  ${({ $clickable, theme }) => $clickable && css`
    cursor: pointer; transition: ${theme.transition};
    &:hover { transform: translateY(-3px); box-shadow: 0 12px 32px rgba(0,0,0,0.18); }
  `}
`;