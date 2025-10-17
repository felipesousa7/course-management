import styled, { css } from 'styled-components';
import { theme } from '../../../styles/theme';
import { media } from '../../../styles/media';

interface InputStyleProps {
  $fullWidth?: boolean;
  $hasError?: boolean;
}

export const InputContainer = styled.div<{ $fullWidth?: boolean }>`
  display: flex;
  flex-direction: column;
  gap: 2px;
  width: ${props => props.$fullWidth ? '100%' : 'auto'};
`;

export const Label = styled.label`
  font-size: ${theme.typography.fontSize.xs};
  font-weight: ${theme.typography.fontWeight.medium};
  color: ${theme.colors.gray400};
`;

export const InputField = styled.input<InputStyleProps>`
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  font-size: ${theme.typography.fontSize.md};
  font-family: inherit;
  border: 2px solid ${props => props.$hasError ? theme.colors.danger : theme.colors.gray300};
  border-radius: ${theme.borderRadius.md};
  background-color: ${theme.colors.white};
  color: ${theme.colors.gray400};
  transition: all 0.2s ease;
  width: 100%;
  box-sizing: border-box;

  &:focus {
    outline: none;
    border-color: ${props => props.$hasError ? theme.colors.danger : theme.colors.primary};
    box-shadow: 0 0 0 3px ${props => 
      props.$hasError 
        ? `${theme.colors.danger}20` 
        : `${theme.colors.primary}20`
    };
    color: ${theme.colors.gray800};
  }

  &:disabled {
    background-color: ${theme.colors.gray200};
    color: ${theme.colors.gray500};
    cursor: not-allowed;
  }

  &::placeholder {
    color: ${theme.colors.gray400};
  }

  ${media.mobile(css`
    padding: ${theme.spacing.md};
    font-size: ${theme.typography.fontSize.md};
  `)}
`;

export const HelperText = styled.span<{ isError?: boolean }>`
  font-size: ${theme.typography.fontSize.xs};
  color: ${props => props.isError ? theme.colors.danger : theme.colors.gray600};
`;
