// client/src/components/pages/StyledLab/Hero.jsx
import styled from 'styled-components';
import { fadeInUp } from '../../../styles/scGlobal';
import { media } from '../../../styles/scMedia';

export const Hero = styled.section`
  background: ${({ theme }) => theme.colors.gradient};
  color: #fff;
  border-radius: ${({ theme }) => theme.radiusMd};
  padding: ${({ theme }) => theme.spacingXl};
  animation: ${fadeInUp} 0.6s ease-out;

  h1 { font-size: 28px; margin-bottom: ${({ theme }) => theme.spacingSm}; }
  p  { font-size: 18px; opacity: 0.9; max-width: 640px; }

  ${media.tablet}  { h1 { font-size: 36px; } p { font-size: 20px; } }
  ${media.desktop} { h1 { font-size: 44px; } }
`;