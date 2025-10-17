import styled from 'styled-components';
import { theme } from '../../styles/theme';

export const RegisterContainer = styled.div`
  min-height: 100vh;
  width: 100vw;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #60a5fa 0%, ${theme.colors.primaryDark} 100%);
  padding: ${theme.spacing.lg};
  box-sizing: border-box;
  margin: 0;
  position: fixed;
  top: 0;
  left: 0;
`;

export const RegisterForm = styled.form`
  background: ${theme.colors.white};
  padding: ${theme.spacing.xl};
  border-radius: ${theme.borderRadius.lg};
  box-shadow: 0 30px 60px rgba(0, 0, 0, 0.25), 0 15px 30px rgba(0, 0, 0, 0.15);
  width: 100%;
  max-width: 400px;
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.lg};
`;

export const RegisterTitle = styled.h1`
  font-size: ${theme.typography.fontSize.xxl};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.gray900};
  text-align: center;
  margin: 0;
`;

export const RegisterSubtitle = styled.p`
  font-size: ${theme.typography.fontSize.md};
  color: ${theme.colors.gray600};
  text-align: center;
  margin: 0;
`;

export const FormRow = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};
`;

export const RegisterButton = styled.div`
  margin-top: ${theme.spacing.md};
`;

export const LoginLink = styled.div`
  text-align: center;
  margin-top: ${theme.spacing.md};

  p {
    font-size: ${theme.typography.fontSize.sm};
    color: ${theme.colors.gray600};
    margin: 0;
  }

  a {
    color: ${theme.colors.primary};
    text-decoration: none;
    font-weight: ${theme.typography.fontWeight.medium};
    cursor: pointer;

    &:hover {
      text-decoration: underline;
    }
  }
`;
