// client/src/components/pages/StyledLab/ui/Container.jsx
import styled from 'styled-components';
import { media } from '../../../../styles/scMedia';

export const Container = styled.div`
  width: 100%;
  max-width: ${({ $fluid }) => ($fluid ? '100%' : '1280px')};
  margin: 0 auto;
  padding: ${({ theme }) => theme.spacingLg} ${({ theme }) => theme.spacingMd};

  ${media.tablet}  { padding: ${({ theme }) => theme.spacingXl} ${({ theme }) => theme.spacingLg}; }
  ${media.desktop} { padding: ${({ theme }) => theme.spacingXl} ${({ theme }) => theme.spacingXl}; }
`;