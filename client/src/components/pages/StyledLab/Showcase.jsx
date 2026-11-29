// client/src/components/pages/StyledLab/Showcase.jsx
import React from 'react';
import styled from 'styled-components';
import { media } from '../../../styles/scMedia';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { Text } from './ui/Text';

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${({ theme }) => theme.spacingMd};
  ${media.tablet}  { grid-template-columns: repeat(2, 1fr); }
  ${media.desktop} { grid-template-columns: repeat(3, 1fr); }
  ${media.large}   { grid-template-columns: repeat(4, 1fr); }
`;

const items = [
  { title: 'Button', desc: 'variant / size / disabled / loading', tone: 'primary' },
  { title: 'Input', desc: '.attrs() + $error state', tone: 'secondary' },
  { title: 'Card', desc: '$elevation + $clickable', tone: 'warning' },
  { title: 'Badge', desc: '$tone через props', tone: 'danger' },
  { title: 'Container', desc: '$fluid + адаптивные отступы', tone: 'primary' },
  { title: 'Text', desc: '$size / $muted / $bold', tone: 'secondary' },
];

export const Showcase = () => (
  <Grid>
    {items.map((it) => (
      <Card key={it.title} $clickable>
        <Badge $tone={it.tone}>{it.title}</Badge>
        <Text $size="sm" $muted>{it.desc}</Text>
      </Card>
    ))}
  </Grid>
);