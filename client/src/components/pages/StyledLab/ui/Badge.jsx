// client/src/components/pages/StyledLab/ui/Badge.jsx
import styled from 'styled-components';

export const Badge = styled.span.attrs({ role: 'status' })`
  display: inline-flex;
  align-items: center;
  padding: ${({ theme }) => theme.spacingXs} ${({ theme }) => theme.spacingSm};
  border-radius: ${({ theme }) => theme.radiusPill};
  font-size: 12px;
  font-weight: 700;
  color: #fff;
  background: ${({ $tone, theme }) =>
    $tone === 'danger'  ? theme.colors.danger :
    $tone === 'warning' ? theme.colors.warning :
    $tone === 'secondary' ? theme.colors.secondary : theme.colors.primary};
`;