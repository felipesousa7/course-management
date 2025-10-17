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
