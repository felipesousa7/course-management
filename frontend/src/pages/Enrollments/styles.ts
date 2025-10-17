import styled, { css } from 'styled-components';
import { theme } from '../../styles/theme';
import { media } from '../../styles/media';

export const PageContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.lg};
  width: 100%;
  min-width: 1200px;
  box-sizing: border-box;
  overflow-x: hidden;

  ${media.mobile(css`
    gap: ${theme.spacing.md};
    padding: 0;
    min-width: auto;
  `)}
`;

export const PageHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: ${theme.spacing.md};
  width: 100%;
  box-sizing: border-box;

  ${media.mobile(css`
    flex-direction: column;
    align-items: stretch;
    gap: ${theme.spacing.sm};
  `)}
`;

export const PageTitle = styled.h1`
  font-size: ${theme.typography.fontSize.xxxl};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.gray800};
  margin: 0;

  ${media.mobile(css`
    font-size: ${theme.typography.fontSize.xxl};
    text-align: center;
  `)}
`;

export const FiltersContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: ${theme.spacing.md};
  width: 100%;
  box-sizing: border-box;
  align-items: end;

  ${media.mobile(css`
    grid-template-columns: 1fr;
    gap: ${theme.spacing.sm};
  `)}
`;

export const TableContainer = styled.div`
  background-color: ${theme.colors.white};
  border-radius: ${theme.borderRadius.lg};
  box-shadow: ${theme.shadows.sm};
  padding: ${theme.spacing.lg};
  width: 100%;
  box-sizing: border-box;
  overflow-x: hidden;

  ${media.mobile(css`
    padding: ${theme.spacing.sm};
    border-radius: ${theme.borderRadius.md};
    overflow: visible;
  `)}
`;

export const ActionsContainer = styled.div`
  display: flex;
  gap: ${theme.spacing.sm};
  width: 100%;
  box-sizing: border-box;
  justify-content: center;
  flex-wrap: wrap;

  ${media.mobile(css`
    flex-direction: row;
    gap: ${theme.spacing.xs};
    justify-content: center;
    flex-wrap: nowrap;
    overflow-x: auto;
    padding: ${theme.spacing.xs} 0;
    
    /* Esconder scrollbar */
    scrollbar-width: none;
    -ms-overflow-style: none;
    
    &::-webkit-scrollbar {
      display: none;
    }
  `)}
`;

export const StatusBadge = styled.span<{ status: 'active' | 'inactive' | 'completed' }>`
  padding: ${theme.spacing.xs} ${theme.spacing.sm};
  border-radius: ${theme.borderRadius.sm};
  font-size: ${theme.typography.fontSize.xs};
  font-weight: ${theme.typography.fontWeight.medium};
  background-color: ${props => {
    switch (props.status) {
      case 'active':
        return `${theme.colors.success}20`;
      case 'inactive':
        return `${theme.colors.danger}20`;
      case 'completed':
        return `${theme.colors.info}20`;
      default:
        return `${theme.colors.gray500}20`;
    }
  }};
  color: ${props => {
    switch (props.status) {
      case 'active':
        return theme.colors.success;
      case 'inactive':
        return theme.colors.danger;
      case 'completed':
        return theme.colors.info;
      default:
        return theme.colors.gray500;
    }
  }};
`;

export const PersonInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xs};
`;

export const CourseInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xs};
`;
