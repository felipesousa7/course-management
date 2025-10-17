import styled, { css } from 'styled-components';
import { theme } from '../../../styles/theme';
import { media } from '../../../styles/media';

interface ButtonStyleProps {
  $variant?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info';
  $size?: 'sm' | 'md' | 'lg';
  $fullWidth?: boolean;
  $loading?: boolean;
}

export const ButtonContainer = styled.button<ButtonStyleProps>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${theme.spacing.sm};
  padding: ${props => {
    switch (props.$size) {
      case 'sm': return `${theme.spacing.sm} ${theme.spacing.md}`;
      case 'lg': return `${theme.spacing.md} ${theme.spacing.xl}`;
      default: return `${theme.spacing.sm} ${theme.spacing.lg}`;
    }
  }};
  font-size: ${props => {
    switch (props.$size) {
      case 'sm': return theme.typography.fontSize.sm;
      case 'lg': return theme.typography.fontSize.lg;
      default: return theme.typography.fontSize.md;
    }
  }};
  font-weight: ${theme.typography.fontWeight.medium};
  border: none;
  border-radius: ${theme.borderRadius.md};
  cursor: pointer;
  transition: all 0.2s ease;
  width: ${props => props.$fullWidth ? '100%' : 'auto'};
  opacity: ${props => props.$loading ? 0.7 : 1};
  pointer-events: ${props => props.$loading ? 'none' : 'auto'};

  /* Variantes de cor */
  background-color: ${props => {
    switch (props.$variant) {
      case 'secondary': return theme.colors.secondary;
      case 'success': return theme.colors.success;
      case 'danger': return theme.colors.danger;
      case 'warning': return theme.colors.warning;
      case 'info': return theme.colors.info;
      default: return theme.colors.primary;
    }
  }};
  color: ${props => {
    switch (props.$variant) {
      case 'warning': return theme.colors.dark;
      default: return theme.colors.white;
    }
  }};

  &:hover:not(:disabled) {
    background-color: ${props => {
      switch (props.$variant) {
        case 'secondary': return theme.colors.gray600;
        case 'success': return '#218838';
        case 'danger': return '#c82333';
        case 'warning': return '#e0a800';
        case 'info': return '#138496';
        default: return theme.colors.primaryDark;
      }
    }};
    transform: translateY(-1px);
    box-shadow: ${theme.shadows.md};
  }

  &:active:not(:disabled) {
    transform: translateY(0);
    box-shadow: ${theme.shadows.sm};
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px ${props => {
      switch (props.$variant) {
        case 'secondary': return `${theme.colors.secondary}40`;
        case 'success': return `${theme.colors.success}40`;
        case 'danger': return `${theme.colors.danger}40`;
        case 'warning': return `${theme.colors.warning}40`;
        case 'info': return `${theme.colors.info}40`;
        default: return `${theme.colors.primary}40`;
      }
    }};
  }

  ${media.mobile(css`
    padding: ${theme.spacing.md} ${theme.spacing.lg};
    font-size: ${theme.typography.fontSize.md};
    min-height: 44px; /* Touch target size */
    
    /* Para botões pequenos em mobile */
    &[data-size="sm"] {
      padding: ${theme.spacing.sm} ${theme.spacing.md};
      font-size: ${theme.typography.fontSize.sm};
      min-height: 36px;
      min-width: 36px;
    }
  `)}
`;

export const LoadingSpinner = styled.div`
  width: 16px;
  height: 16px;
  border: 2px solid transparent;
  border-top: 2px solid currentColor;
  border-radius: 50%;
  animation: spin 1s linear infinite;

  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;
