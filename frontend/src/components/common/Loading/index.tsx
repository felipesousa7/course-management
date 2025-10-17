import React from 'react';
import { LoadingContainer, Spinner, LoadingText } from './styles';
import { theme } from '../../../styles/theme';

interface LoadingProps {
  size?: 'sm' | 'md' | 'lg';
  color?: string;
  text?: string;
}

export const Loading: React.FC<LoadingProps> = ({
  size = 'md',
  color = theme.colors.primary,
  text
}) => {
  return (
    <LoadingContainer>
      <Spinner size={size} color={color} />
      {text && <LoadingText>{text}</LoadingText>}
    </LoadingContainer>
  );
};