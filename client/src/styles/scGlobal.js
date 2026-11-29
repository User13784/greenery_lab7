import { createGlobalStyle, keyframes } from 'styled-components';

export const fadeInUp = keyframes`
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
`;

export const pulse = keyframes`
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
`;

export const wiggle = keyframes`
  0%, 100% { transform: rotate(0); }
  25% { transform: rotate(-14deg); }
  75% { transform: rotate(14deg); }
`;

export const spin = keyframes`
  to { transform: rotate(360deg); }
`;

export const ScGlobalStyle = createGlobalStyle`
  :root {
    --sc-primary: ${({ theme }) => theme.colors.primary};
    --sc-surface: ${({ theme }) => theme.colors.surface};
    --sc-text:    ${({ theme }) => theme.colors.text};
  }

  .sc-lab-root,
  .sc-lab-root *,
  .sc-lab-root *::before,
  .sc-lab-root *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  .sc-lab-root {
    font-family: ${({ theme }) => theme.fontFamily};
    font-size: ${({ theme }) => theme.fontSizeBase};
    color: ${({ theme }) => theme.colors.text};
    background: ${({ theme }) => theme.colors.body};
    min-height: 100vh;
    transition: background 0.3s ease, color 0.3s ease;
    animation: ${fadeInUp} 0.5s ease-out;
  }

  .sc-lab-root a {
    color: var(--sc-primary);
    text-decoration: none;
  }

  .sc-lab-root ul {
    list-style: none;
  }
`;