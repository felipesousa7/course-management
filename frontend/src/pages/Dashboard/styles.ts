import styled, { css } from 'styled-components';
import { theme } from '../../styles/theme';
import { media } from '../../styles/media';

export const DashboardContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: ${theme.spacing.lg};
  width: 100%;

  ${media.mobile(css`
    grid-template-columns: 1fr;
    gap: ${theme.spacing.md};
  `)}
`;

export const Card = styled.div`
  background-color: ${theme.colors.white};
  border-radius: ${theme.borderRadius.lg};
  box-shadow: ${theme.shadows.sm};
  padding: ${theme.spacing.xl};
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: ${theme.spacing.md};
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  cursor: pointer;

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${theme.shadows.md};
  }

  ${media.mobile(css`
    padding: ${theme.spacing.lg};
    border-radius: ${theme.borderRadius.md};
  `)}
`;

export const CardIcon = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background-color: ${theme.colors.primary}20;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${theme.colors.primary};

  ${media.mobile(css`
    width: 50px;
    height: 50px;
  `)}
`;

export const CardTitle = styled.h3`
  font-size: ${theme.typography.fontSize.lg};
  font-weight: ${theme.typography.fontWeight.semibold};
  color: ${theme.colors.gray800};
  margin: 0;

  ${media.mobile(css`
    font-size: ${theme.typography.fontSize.md};
  `)}
`;

export const CardDescription = styled.p`
  font-size: ${theme.typography.fontSize.md};
  color: ${theme.colors.gray600};
  margin: 0;
  line-height: 1.5;

  ${media.mobile(css`
    font-size: ${theme.typography.fontSize.sm};
  `)}
`;

export const WelcomeTitle = styled.h1`
  font-size: ${theme.typography.fontSize.xxxl};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.gray800};
  margin-bottom: ${theme.spacing.lg};
  text-align: center;

  ${media.mobile(css`
    font-size: ${theme.typography.fontSize.xxl};
    margin-bottom: ${theme.spacing.md};
  `)}
`;

export const WelcomeContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xl};
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  min-height: calc(100vh - 300px);
  justify-content: center;

  ${media.mobile(css`
    gap: ${theme.spacing.lg};
    padding: 0 ${theme.spacing.md};
    min-height: calc(100vh - 250px);
  `)}
`;
