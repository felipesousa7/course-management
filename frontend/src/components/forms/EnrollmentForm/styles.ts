import styled, { css } from 'styled-components';
import { theme } from '../../../styles/theme';
import { media } from '../../../styles/media';

export const FormContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.lg};
`;

export const FormRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${theme.spacing.md};

  ${media.tablet(css`
    grid-template-columns: 1fr;
  `)}
`;

export const FormActions = styled.div`
  display: flex;
  gap: ${theme.spacing.md};
  justify-content: flex-end;
  margin-top: ${theme.spacing.lg};

  ${media.mobile(css`
    flex-direction: column;
    gap: ${theme.spacing.sm};
  `)}
`;

export const SelectField = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xs};
`;

export const SelectLabel = styled.label`
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.medium};
  color: ${theme.colors.gray700};
`;

export const Select = styled.select`
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  border: 1px solid ${theme.colors.gray300};
  border-radius: ${theme.borderRadius.md};
  font-size: ${theme.typography.fontSize.md};
  background-color: ${theme.colors.white};
  color: ${theme.colors.gray800};
  transition: border-color 0.2s ease;
  width: 100%;
  box-sizing: border-box;

  &:focus {
    outline: none;
    border-color: ${theme.colors.primary};
    box-shadow: 0 0 0 3px ${theme.colors.primary}20;
  }

  &:disabled {
    background-color: ${theme.colors.gray100};
    color: ${theme.colors.gray500};
    cursor: not-allowed;
  }

  ${media.mobile(css`
    padding: ${theme.spacing.md};
    font-size: ${theme.typography.fontSize.md};
  `)}
`;

export const ErrorMessage = styled.span`
  font-size: ${theme.typography.fontSize.xs};
  color: ${theme.colors.danger};
`;
