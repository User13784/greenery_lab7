
export const bp = {
  mobile: 320,
  tablet: 768,
  desktop: 1024,
  large: 1920,
};

export const media = {
  mobile: `@media (min-width: ${bp.mobile}px)`,
  tablet: `@media (min-width: ${bp.tablet}px)`,
  desktop: `@media (min-width: ${bp.desktop}px)`,
  large: `@media (min-width: ${bp.large}px)`,
  belowTablet: `@media (max-width: ${bp.tablet - 0.02}px)`,
  belowDesktop: `@media (max-width: ${bp.desktop - 0.02}px)`,
};