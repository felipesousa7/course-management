import styled, { css } from 'styled-components';
import { theme } from '../../../styles/theme';
import { media } from '../../../styles/media';

interface TableStyleProps {
  $align?: 'left' | 'center' | 'right';
  $width?: string;
  $clickable?: boolean;
  $sortable?: boolean;
}

export const TableContainer = styled.div`
  background-color: ${theme.colors.white};
  border-radius: ${theme.borderRadius.lg};
  box-shadow: ${theme.shadows.sm};
  overflow: hidden;
  width: 100%;
  box-sizing: border-box;

  ${media.mobile(css`
    border-radius: ${theme.borderRadius.md};
    overflow: visible;
    padding: 0;
  `)}
`;

export const TableElement = styled.table`
  width: 100%;
  border-collapse: collapse;

  ${media.mobile(css`
    display: block;
    width: 100%;
  `)}
`;

export const TableHeader = styled.thead`
  background-color: ${theme.colors.gray100};

  ${media.mobile(css`
    display: none;
  `)}
`;

export const TableHeaderCell = styled.th<TableStyleProps>`
  padding: ${theme.spacing.md} ${theme.spacing.lg};
  text-align: ${props => props.$align || 'center'};
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.semibold};
  color: ${theme.colors.gray700};
  border-bottom: 1px solid ${theme.colors.gray200};
  width: ${props => props.$width || 'auto'};
  cursor: ${props => props.$sortable ? 'pointer' : 'default'};
  user-select: none;

  &:hover {
    background-color: ${props => props.$sortable ? theme.colors.gray100 : 'transparent'};
  }

  ${media.mobile(css`
    display: none;
  `)}
`;

export const TableBody = styled.tbody`
  ${media.mobile(css`
    display: block;
    width: 100%;
  `)}
`;

export const TableRow = styled.tr<{ $clickable?: boolean }>`
  cursor: ${props => props.$clickable ? 'pointer' : 'default'};
  transition: background-color 0.2s ease;

  &:hover {
    background-color: ${props => props.$clickable ? theme.colors.gray100 : 'transparent'};
  }

  &:not(:last-child) {
    border-bottom: 1px solid ${theme.colors.gray200};
  }

  ${media.mobile(css<{ $clickable?: boolean }>`
    display: block;
    margin-bottom: ${theme.spacing.md};
    padding: ${theme.spacing.md};
    background-color: ${theme.colors.white};
    border-radius: ${theme.borderRadius.md};
    box-shadow: ${theme.shadows.sm};
    border: none;
    width: 100%;
    box-sizing: border-box;

    &:hover {
      background-color: ${props => props.$clickable ? theme.colors.gray100 : theme.colors.white};
    }
  `)}
`;

export const TableCell = styled.td<{ $align?: 'left' | 'center' | 'right' }>`
  padding: ${theme.spacing.md} ${theme.spacing.lg};
  text-align: ${props => props.$align || 'center'};
  font-size: ${theme.typography.fontSize.md};
  color: ${theme.colors.gray800};

  ${media.mobile(css`
    display: block;
    padding: ${theme.spacing.xs} 0;
    text-align: left;
    font-size: ${theme.typography.fontSize.sm};
    border: none;
    width: 100%;
    box-sizing: border-box;

    &:before {
      content: attr(data-label) ': ';
      font-weight: ${theme.typography.fontWeight.semibold};
      color: ${theme.colors.gray600};
      display: block;
      margin-bottom: ${theme.spacing.xs};
      font-size: ${theme.typography.fontSize.xs};
    }
  `)}
`;

export const EmptyState = styled.div`
  padding: ${theme.spacing.xxl};
  text-align: center;
  color: ${theme.colors.gray500};
  font-size: ${theme.typography.fontSize.md};
`;

export const LoadingState = styled.div`
  padding: ${theme.spacing.xxl};
  text-align: center;
  color: ${theme.colors.gray500};
  font-size: ${theme.typography.fontSize.md};
`;

export const SortButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  display: flex;
  align-items: center;
  color: ${theme.colors.gray600};
  transition: color 0.2s ease;

  &:hover {
    color: ${theme.colors.gray800};
  }
`;
