import React from 'react';
import { ScMedCard, ScMedIcon, ScMedName, ScMedDesc, ScMedPrice, ScBadge, ScButton } from '../components/pages/StyledLab';

export default {
  title: 'Components/ScMedCard',
  component: ScMedCard,
};

export const Default = () => (
  <ScMedCard style={{ maxWidth: '300px' }}>
    <ScBadge $tone="primary">Популярное</ScBadge>
    <ScMedIcon>💊</ScMedIcon>
    <ScMedName>Парацетамол</ScMedName>
    <ScMedDesc>Жаропонижающее, обезболивающее</ScMedDesc>
    <ScMedPrice>1.50 Br</ScMedPrice>
    <ScButton $variant="primary" $size="sm">В корзину</ScButton>
  </ScMedCard>
);

export const WithDifferentTones = () => (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
    <ScMedCard>
      <ScBadge $tone="primary">Популярное</ScBadge>
      <ScMedIcon>💊</ScMedIcon>
      <ScMedName>Парацетамол</ScMedName>
      <ScMedDesc>Жаропонижающее</ScMedDesc>
      <ScMedPrice>1.50 Br</ScMedPrice>
    </ScMedCard>
    <ScMedCard>
      <ScBadge $tone="danger">Рецептурный</ScBadge>
      <ScMedIcon>💉</ScMedIcon>
      <ScMedName>Аспирин</ScMedName>
      <ScMedDesc>Антиагрегант, 500 мг</ScMedDesc>
      <ScMedPrice>1.80 Br</ScMedPrice>
    </ScMedCard>
  </div>
);