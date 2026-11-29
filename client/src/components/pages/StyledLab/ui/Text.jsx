// client/src/components/pages/StyledLab/ui/Text.jsx
import styled from 'styled-components';

export const Text = styled.p`
  font-size: ${({ $size, theme }) =>
    $size === 'xl' ? theme.fontSizeXl :
    $size === 'lg' ? theme.fontSizeLg :
    $size === 'sm' ? theme.fontSizeSm : theme.fontSizeBase};

  color: ${({ $muted, theme }) => ($muted ? theme.colors.textMuted : theme.colors.text)};
  font-weight: ${({ $bold }) => ($bold ? 700 : 400)};
  margin: 0;
`;