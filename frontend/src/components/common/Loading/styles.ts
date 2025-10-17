import styled, { keyframes } from 'styled-components';
import { theme } from '../../../styles/theme';

interface LoadingStyleProps {
  size: 'sm' | 'md' | 'lg';
  color: string;
}

const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

export const LoadingContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${theme.spacing.md};
`;

export const Spinner = styled.div<LoadingStyleProps>`
  border: 3px solid ${theme.colors.gray200};
  border-top: 3px solid ${props => props.color};
  border-radius: 50%;
  width: ${props => {
    switch (props.size) {
      case 'sm': return '20px';
      case 'lg': return '60px';
      default: return '40px';
    }
  }};
  height: ${props => {
    switch (props.size) {
      case 'sm': return '20px';
      case 'lg': return '60px';
      default: return '40px';
    }
  }};
  animation: ${spin} 1s linear infinite;
`;

export const LoadingText = styled.span`
  font-size: ${theme.typography.fontSize.md};
  color: ${theme.colors.gray600};
  font-weight: ${theme.typography.fontWeight.medium};
`;
