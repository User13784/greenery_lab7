// client/src/components/pages/StyledLab/index.jsx
import React, { useState, useMemo, useEffect } from 'react';
import { ThemeProvider, styled, keyframes, createGlobalStyle } from 'styled-components';

import { lightTheme, darkTheme } from '../../../styles/scTheme';
import { media } from '../../../styles/scMedia';
import {
  ScGlobalStyle,
  fadeInUp,
  pulse,
  wiggle,
  spin,
} from '../../../styles/scGlobal';

// ====== АНИМАЦИИ ======
const slideIn = keyframes`
  from { transform: translateX(-100%); }
  to   { transform: translateX(0); }
`;

const slideOut = keyframes`
  from { transform: translateX(0); }
  to   { transform: translateX(-100%); }
`;

const fadeIn = keyframes`
  from { opacity: 0; }
  to   { opacity: 1; }
`;

// ====== SIDEBAR ======
const ScSidebar = styled.aside`
  position: fixed;
  top: 0;
  left: 0;
  width: 260px;
  height: 100vh;
  background: ${({ theme }) => theme.colors.surface};
  border-right: 1px solid ${({ theme }) => theme.colors.border};
  padding: ${({ theme }) => theme.spacingLg} 0;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacingXs};
  overflow-y: auto;
  z-index: 1000;

  ${media.belowTablet} {
    transform: translateX(${({ $isOpen }) => ($isOpen ? '0' : '-100%')});
    transition: transform 0.3s ease-in-out;
    padding-top: 80px; /* ✅ Отступ сверху, чтобы кнопка не наезжала */
  }
`;

const ScLogo = styled.div`
  font-size: ${({ theme }) => theme.fontSizeLg};
  font-weight: 700;
  color: ${({ theme }) => theme.colors.primary};
  padding: 0 ${({ theme }) => theme.spacingLg};
  margin-bottom: ${({ theme }) => theme.spacingMd};
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacingSm};
`;

const ScNav = styled.nav`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacingXs};
  flex: 1;
`;

const ScNavLink = styled.a`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacingSm};
  padding: ${({ theme }) => theme.spacingSm} ${({ theme }) => theme.spacingLg};
  color: ${({ $active, theme }) =>
    $active ? theme.colors.primary : theme.colors.text};
  background: ${({ $active, theme }) =>
    $active ? theme.colors.surfaceAlt : 'transparent'};
  font-size: ${({ theme }) => theme.fontSizeBase};
  cursor: pointer;
  transition: ${({ theme }) => theme.transition};
  text-decoration: none;

  &:hover {
    background: ${({ theme }) => theme.colors.surfaceAlt};
    color: ${({ theme }) => theme.colors.primary};
  }

  ${({ $active, theme }) =>
    $active &&
    `
    border-left: 3px solid ${theme.colors.primary};
    font-weight: 600;
  `}
`;

const ScNavIcon = styled.span`
  font-size: 1.2rem;
`;

// ====== OVERLAY ======
const ScOverlay = styled.div`
  display: none;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  background: rgba(0, 0, 0, 0.5);
  z-index: 999;
  animation: ${fadeIn} 0.3s ease-in-out;

  ${media.belowTablet} {
    display: ${({ $isOpen }) => ($isOpen ? 'block' : 'none')};
  }
`;

// ====== HEADER ======
const ScHeader = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: ${({ theme }) => theme.spacingMd} ${({ theme }) => theme.spacingLg};
  background: ${({ theme }) => theme.colors.surface};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  margin-bottom: ${({ theme }) => theme.spacingLg};
  border-radius: ${({ theme }) => theme.radiusMd};
  box-shadow: ${({ theme }) => theme.colors.shadow};
  position: relative;
  gap: ${({ theme }) => theme.spacingSm};

  ${media.belowTablet} {
    flex-direction: row;
  }
`;

const ScHeaderTitle = styled.h1`
  font-size: ${({ theme }) => theme.fontSizeLg};
  color: ${({ theme }) => theme.colors.primary};
  margin: 0;
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacingSm};
  flex: 1;
  justify-content: center;

  ${media.belowTablet} {
    font-size: ${({ theme }) => theme.fontSizeBase};
  }
`;

const ScHeaderActions = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacingSm};
  align-items: center;
`;

// ====== БУРГЕР-КНОПКА ======
const ScBurgerBtn = styled.button.attrs({ type: 'button', 'aria-label': 'Меню' })`
  display: none;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  min-width: 44px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radiusMd};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
  font-size: 22px;
  cursor: pointer;
  transition: ${({ theme }) => theme.transition};
  z-index: 1001;
  position: relative; /* ✅ Относительное позиционирование */

  &:hover {
    background: ${({ theme }) => theme.colors.surfaceAlt};
    transform: scale(1.05);
  }

  ${media.belowTablet} {
    display: flex;
  }
`;

const ScThemeBtn = styled.button.attrs({ type: 'button' })`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacingSm};
  padding: ${({ theme }) => theme.spacingSm} ${({ theme }) => theme.spacingMd};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radiusPill};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
  cursor: pointer;
  transition: ${({ theme }) => theme.transition};
  font: inherit;

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${({ theme }) => theme.colors.shadow};
    span { animation: ${wiggle} 0.5s ease-in-out; }
  }
`;

// ====== MAIN ======
const ScMain = styled.main`
  flex: 1;
  padding: ${({ theme }) => theme.spacingLg};
  max-width: ${({ theme }) => theme.maxWidth};
  margin: 0 auto;
  width: 100%;

  ${media.tablet} {
    margin-left: 260px;
    padding: ${({ theme }) => theme.spacingXl};
  }
`;

// ====== HERO ======
const ScHero = styled.section`
  background: ${({ theme }) => theme.colors.gradient};
  color: #fff;
  border-radius: ${({ theme }) => theme.radiusMd};
  padding: ${({ theme }) => theme.spacingXl};
  animation: ${fadeInUp} 0.6s ease-out;
  margin-bottom: ${({ theme }) => theme.spacingLg};
  position: relative;
  overflow: hidden;

  &::before {
    content: '💊';
    position: absolute;
    right: 40px;
    top: 50%;
    transform: translateY(-50%);
    font-size: 120px;
    opacity: 0.2;
  }

  h2 {
    font-size: 28px;
    margin-bottom: ${({ theme }) => theme.spacingSm};
    position: relative;
    z-index: 1;
  }
  p {
    font-size: 18px;
    opacity: 0.9;
    max-width: 640px;
    position: relative;
    z-index: 1;
  }

  ${media.tablet} {
    h2 { font-size: 36px; }
    p { font-size: 20px; }
  }
  ${media.desktop} {
    h2 { font-size: 44px; }
  }
`;

// ====== GRID ======
const ScGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${({ theme }) => theme.spacingMd};
  margin-bottom: ${({ theme }) => theme.spacingLg};

  ${media.tablet} {
    grid-template-columns: repeat(2, 1fr);
  }
  ${media.desktop} {
    grid-template-columns: repeat(3, 1fr);
  }
  ${media.large} {
    grid-template-columns: repeat(4, 1fr);
  }
`;

const ScMedCard = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radiusMd};
  padding: ${({ theme }) => theme.spacingLg};
  transition: ${({ theme }) => theme.transition};
  cursor: pointer;
  position: relative;
  overflow: hidden;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 32px rgba(46, 125, 50, 0.2);
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

const ScMedIcon = styled.div`
  font-size: 48px;
  margin-bottom: ${({ theme }) => theme.spacingSm};
  animation: ${pulse} 2s ease-in-out infinite;
`;

const ScMedName = styled.h3`
  font-size: ${({ theme }) => theme.fontSizeBase};
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: ${({ theme }) => theme.spacingXs};
`;

const ScMedDesc = styled.p`
  font-size: ${({ theme }) => theme.fontSizeSm};
  color: ${({ theme }) => theme.colors.textMuted};
  margin-bottom: ${({ theme }) => theme.spacingSm};
  line-height: 1.4;
`;

const ScMedPrice = styled.div`
  font-size: ${({ theme }) => theme.fontSizeLg};
  font-weight: 700;
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: ${({ theme }) => theme.spacingSm};
`;

const ScBadge = styled.span.attrs({ role: 'status' })`
  display: inline-flex;
  align-items: center;
  padding: ${({ theme }) => theme.spacingXs} ${({ theme }) => theme.spacingSm};
  border-radius: ${({ theme }) => theme.radiusPill};
  font-size: 11px;
  font-weight: 700;
  color: #fff;
  background: ${({ $tone, theme }) =>
    $tone === 'danger'
      ? theme.colors.danger
      : $tone === 'warning'
      ? theme.colors.warning
      : $tone === 'secondary'
      ? theme.colors.secondary
      : theme.colors.success};
  margin-bottom: ${({ theme }) => theme.spacingSm};
`;

// ====== ФОРМА ======
const ScFormCard = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radiusMd};
  padding: ${({ theme }) => theme.spacingXl};
  box-shadow: ${({ theme }) => theme.colors.shadow};
  margin-bottom: ${({ theme }) => theme.spacingLg};
`;

const ScFormTitle = styled.h2`
  font-size: ${({ theme }) => theme.fontSizeLg};
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: ${({ theme }) => theme.spacingMd};
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacingSm};
`;

const ScInput = styled.input.attrs(({ type = 'text' }) => ({ type }))`
  width: 100%;
  padding: ${({ theme }) => theme.spacingSm} ${({ theme }) => theme.spacingMd};
  border-radius: ${({ theme }) => theme.radiusMd};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
  font: inherit;
  transition: ${({ theme }) => theme.transition};
  margin-bottom: ${({ theme }) => theme.spacingMd};

  &::placeholder { color: ${({ theme }) => theme.colors.textMuted}; }
  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: 0 0 0 3px ${({ theme }) => theme.colors.primary}33;
  }
  ${({ $error, theme }) =>
    $error &&
    `
    border-color: ${theme.colors.danger};
    &:focus { box-shadow: 0 0 0 3px ${theme.colors.danger}33; }
  `}
`;

const ScTextarea = styled.textarea`
  width: 100%;
  padding: ${({ theme }) => theme.spacingSm} ${({ theme }) => theme.spacingMd};
  border-radius: ${({ theme }) => theme.radiusMd};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
  font: inherit;
  transition: ${({ theme }) => theme.transition};
  margin-bottom: ${({ theme }) => theme.spacingMd};
  min-height: 100px;
  resize: vertical;

  &::placeholder { color: ${({ theme }) => theme.colors.textMuted}; }
  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: 0 0 0 3px ${({ theme }) => theme.colors.primary}33;
  }
`;

const ScButton = styled.button.attrs({ type: 'button' })`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacingSm};
  padding: ${({ $size, theme }) =>
    $size === 'sm'
      ? `${theme.spacingXs} ${theme.spacingSm}`
      : $size === 'lg'
      ? `${theme.spacingMd} ${theme.spacingLg}`
      : `${theme.spacingSm} ${theme.spacingMd}`};
  border: none;
  border-radius: ${({ theme }) => theme.radiusMd};
  font-weight: 600;
  cursor: pointer;
  transition: ${({ theme }) => theme.transition};
  font: inherit;
  margin-right: ${({ theme }) => theme.spacingSm};
  margin-bottom: ${({ theme }) => theme.spacingSm};

  background: ${({ $variant, theme }) =>
    $variant === 'danger'
      ? theme.colors.danger
      : $variant === 'secondary'
      ? theme.colors.secondary
      : $variant === 'ghost'
      ? 'transparent'
      : theme.colors.primary};
  color: ${({ $variant, theme }) =>
    $variant === 'ghost' ? theme.colors.primary : '#fff'};

  ${({ $variant, theme }) =>
    $variant === 'ghost' &&
    `
    border: 1px solid ${theme.colors.border};
    background: ${theme.colors.surface};
  `}

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: ${({ theme }) => theme.colors.shadow};
  }
  &:disabled { opacity: 0.5; cursor: not-allowed; }

  ${({ $loading }) =>
    $loading &&
    `
    position: relative; color: transparent !important;
    &::after {
      content: ''; position: absolute; width: 18px; height: 18px;
      border: 2px solid rgba(255,255,255,0.4); border-top-color: #fff;
      border-radius: 50%; animation: ${spin} 0.7s linear infinite;
    }
  `}
`;

const SuccessMessage = styled.div`
  color: ${({ theme }) => theme.colors.success};
  font-size: ${({ theme }) => theme.fontSizeLg};
  padding: ${({ theme }) => theme.spacingXl};
  text-align: center;
`;

const ErrorMessage = styled.p`
  color: ${({ theme }) => theme.colors.danger};
  font-size: ${({ theme }) => theme.fontSizeSm};
  margin-bottom: ${({ theme }) => theme.spacingMd};
`;

// ====== FOOTER ======
const ScFooter = styled.footer`
  margin-top: ${({ theme }) => theme.spacingXl};
  padding: ${({ theme }) => theme.spacingLg};
  background: ${({ theme }) => theme.colors.surface};
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radiusMd};
  text-align: center;
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: ${({ theme }) => theme.fontSizeSm};
`;

// ====== ДАННЫЕ ======
const categories = [
  { path: '/', label: 'Главная', icon: '🏠' },
  { path: '/catalog', label: 'Каталог', icon: '📋' },
  { path: '/medicines', label: 'Лекарства', icon: '💊' },
  { path: '/pharmacies', label: 'Аптеки', icon: '🏥' },
  { path: '/favorites', label: 'Избранное', icon: '♡' },
  { path: '/cart', label: 'Корзина', icon: '🛒' },
  { path: '/orders', label: 'Заказы', icon: '📦' },
  { path: '/styled-lab', label: 'Аптека Online', icon: '⚕️' },
];

const medicines = [
  {
    icon: '💊',
    name: 'Парацетамол',
    desc: 'Жаропонижающее, обезболивающее',
    price: '1.50 Br',
    badge: 'Популярное',
    tone: 'primary',
  },
  {
    icon: '🩹',
    name: 'Ибупрофен',
    desc: 'Противовоспалительное',
    price: '2.20 Br',
    badge: 'В наличии',
    tone: 'secondary',
  },
  {
    icon: '🧴',
    name: 'Витамин D3',
    desc: 'Иммуностимулятор, 1000 МЕ',
    price: '4.50 Br',
    badge: 'Акция',
    tone: 'warning',
  },
  {
    icon: '💉',
    name: 'Аспирин',
    desc: 'Антиагрегант, 500 мг',
    price: '1.80 Br',
    badge: 'Рецептурный',
    tone: 'danger',
  },
  {
    icon: '🌿',
    name: 'Эхинацея',
    desc: 'Иммуномодулятор, капли',
    price: '3.20 Br',
    badge: 'Натуральное',
    tone: 'primary',
  },
  {
    icon: '🩺',
    name: 'Омега-3',
    desc: 'Рыбий жир, 1000 мг',
    price: '6.80 Br',
    badge: 'Хит продаж',
    tone: 'secondary',
  },
];

// ====== ГЛАВНЫЙ КОМПОНЕНТ ======
const StyledLab = () => {
  const [mode, setMode] = useState(
    () => localStorage.getItem('sc-lab-theme') || 'light',
  );
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    localStorage.setItem('sc-lab-theme', mode);
  }, [mode]);

  const handleNavClick = () => {
    setIsMenuOpen(false);
  };

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const theme = useMemo(
    () => (mode === 'dark' ? darkTheme : lightTheme),
    [mode],
  );

  const invalidPhone =
    phone.length > 0 && !/^\+?\d{10,12}$/.test(phone.replace(/\s/g, ''));

  const handleSubmit = () => {
    if (!name || invalidPhone) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setName('');
      setPhone('');
      setComment('');
      setTimeout(() => setSubmitted(false), 3000);
    }, 1500);
  };

  return (
    <ThemeProvider theme={theme}>
      <ScGlobalStyle />
      <div className="sc-lab-root">
        <ScOverlay $isOpen={isMenuOpen} onClick={() => setIsMenuOpen(false)} />

        <ScSidebar $isOpen={isMenuOpen}>
          <ScLogo>⚕️ Greenery Pharma</ScLogo>
          <ScNav>
            {categories.map((item) => (
              <ScNavLink
                key={item.path}
                href={item.path}
                $active={item.path === '/styled-lab'}
                onClick={handleNavClick}
              >
                <ScNavIcon>{item.icon}</ScNavIcon>
                {item.label}
              </ScNavLink>
            ))}
          </ScNav>
        </ScSidebar>

        <ScMain>
          <ScHeader>
            <ScBurgerBtn onClick={() => setIsMenuOpen((prev) => !prev)}>
              {isMenuOpen ? '✕' : '☰'}
            </ScBurgerBtn>
            <ScHeaderTitle>💊 Аптека Online</ScHeaderTitle>
            <ScHeaderActions>
              <ScThemeBtn
                onClick={() =>
                  setMode(mode === 'dark' ? 'light' : 'dark')
                }
              >
                <span>{mode === 'dark' ? '☀️' : '🌙'}</span>
                {mode === 'dark' ? 'Светлая' : 'Тёмная'}
              </ScThemeBtn>
            </ScHeaderActions>
          </ScHeader>

          <ScHero>
            <h2>Скидка 20% на витамины</h2>
            <p>
              Только до конца месяца! Укрепите иммунитет с Greenery Pharma.
              Бесплатная доставка от 25 Br.
            </p>
          </ScHero>

          <ScGrid>
            {medicines.map((med) => (
              <ScMedCard key={med.name}>
                <ScBadge $tone={med.tone}>{med.badge}</ScBadge>
                <ScMedIcon>{med.icon}</ScMedIcon>
                <ScMedName>{med.name}</ScMedName>
                <ScMedDesc>{med.desc}</ScMedDesc>
                <ScMedPrice>{med.price}</ScMedPrice>
                <ScButton $variant="primary" $size="sm">
                  В корзину
                </ScButton>
              </ScMedCard>
            ))}
          </ScGrid>

          <ScFormCard>
            <ScFormTitle>📞 Заказать консультацию фармацевта</ScFormTitle>
            {submitted ? (
              <SuccessMessage>
                ✅ Заявка отправлена! Мы перезвоним вам в течение 15 минут.
              </SuccessMessage>
            ) : (
              <>
                <ScInput
                  placeholder="Ваше имя"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                <ScInput
                  placeholder="Телефон (+375291234567)"
                  $error={invalidPhone}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
                {invalidPhone && (
                  <ErrorMessage>Некорректный номер телефона</ErrorMessage>
                )}
                <ScTextarea
                  placeholder="Опишите симптомы или задайте вопрос..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                />
                <ScButton
                  $variant="primary"
                  $loading={loading}
                  onClick={handleSubmit}
                >
                  Отправить заявку
                </ScButton>
                <ScButton
                  $variant="ghost"
                  onClick={() => {
                    setName('');
                    setPhone('');
                    setComment('');
                  }}
                >
                  Очистить
                </ScButton>
              </>
            )}
          </ScFormCard>

          <ScFooter>
            © 2026 Greenery Pharma · Лабораторная работа №11 · Styled
            Components
          </ScFooter>
        </ScMain>
      </div>
    </ThemeProvider>
  );
};

export default StyledLab;
// Добавьте эти экспорты в конец файла, ПЕРЕД export default StyledLab;

export {
  ScButton,
  ScInput,
  ScTextarea,
  ScBadge,
  ScMedCard,
  ScMedIcon,
  ScMedName,
  ScMedDesc,
  ScMedPrice,
  ScFormCard,
  ScFormTitle,
  SuccessMessage,
  ErrorMessage,
};