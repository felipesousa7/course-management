import styled, { css } from 'styled-components';
import { theme } from '../../../styles/theme';
import { media } from '../../../styles/media';

export const FormContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.lg};
`;

export const FormRow = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};
`;

export const FormActions = styled.div`
  display: flex;
  gap: ${theme.spacing.md};
  justify-content: flex-end;
  padding-top: ${theme.spacing.lg};
  border-top: 1px solid ${theme.colors.gray200};

  ${media.mobile(css`
    flex-direction: column;
    gap: ${theme.spacing.sm};
  `)}
`;
