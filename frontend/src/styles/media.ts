import { css } from 'styled-components';
import { theme } from './theme';

// Media query helpers
export const media = {
  mobile: (styles: any) => css`
    @media (max-width: ${theme.breakpoints.mobile}) {
      ${styles}
    }
  `,
  tablet: (styles: any) => css`
    @media (max-width: ${theme.breakpoints.tablet}) {
      ${styles}
    }
  `,
  desktop: (styles: any) => css`
    @media (min-width: ${theme.breakpoints.desktop}) {
      ${styles}
    }
  `,
  // Range queries
  mobileOnly: (styles: any) => css`
    @media (max-width: ${theme.breakpoints.mobile}) {
      ${styles}
    }
  `,
  tabletUp: (styles: any) => css`
    @media (min-width: ${theme.breakpoints.mobile}) {
      ${styles}
    }
  `,
  tabletDown: (styles: any) => css`
    @media (max-width: ${theme.breakpoints.tablet}) {
      ${styles}
    }
  `,
  desktopUp: (styles: any) => css`
    @media (min-width: ${theme.breakpoints.desktop}) {
      ${styles}
    }
  `,
};

// Common responsive patterns
export const responsive = {
  // Hide on mobile
  hideOnMobile: css`
    ${media.mobile(css`
      display: none;
    `)}
  `,
  
  // Show only on mobile
  showOnlyOnMobile: css`
    display: none;
    ${media.mobile(css`
      display: block;
    `)}
  `,
  
  // Stack vertically on mobile
  stackOnMobile: css`
    ${media.mobile(css`
      flex-direction: column;
      gap: ${theme.spacing.md};
    `)}
  `,
  
  // Full width on mobile
  fullWidthOnMobile: css`
    ${media.mobile(css`
      width: 100%;
    `)}
  `,
  
  // Smaller padding on mobile
  smallerPaddingOnMobile: css`
    ${media.mobile(css`
      padding: ${theme.spacing.sm};
    `)}
  `,
  
  // Smaller font on mobile
  smallerFontOnMobile: css`
    ${media.mobile(css`
      font-size: ${theme.typography.fontSize.sm};
    `)}
  `,
};
