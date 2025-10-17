import React, { useState } from 'react';
import { HiChevronUp, HiChevronDown } from 'react-icons/hi';
import { 
  TableContainer, 
  TableElement, 
  TableHeader, 
  TableHeaderCell, 
  TableBody, 
  TableRow, 
  TableCell, 
  EmptyState, 
  LoadingState,
  SortButton
} from './styles';

interface Column<T> {
  key: keyof T;
  title: string;
  render?: (value: any, item: T) => React.ReactNode;
  width?: string;
  align?: 'left' | 'center' | 'right';
  sortable?: boolean;
}

interface TableProps<T> {
  data: T[];
  columns: Column<T>[];
  loading?: boolean;
  emptyMessage?: string;
  onRowClick?: (item: T) => void;
}

export function Table<T extends Record<string, any>>({
  data,
  columns,
  loading = false,
  emptyMessage = 'Nenhum registro encontrado',
  onRowClick
}: TableProps<T>) {
  const [sortField, setSortField] = useState<keyof T | null>(null);
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

  const handleSort = (field: keyof T) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const sortedData = React.useMemo(() => {
    if (!sortField) return data;

    return [...data].sort((a, b) => {
      const aValue = a[sortField];
      const bValue = b[sortField];

      if (aValue === null || aValue === undefined) return 1;
      if (bValue === null || bValue === undefined) return -1;

      if (typeof aValue === 'string' && typeof bValue === 'string') {
        const comparison = aValue.localeCompare(bValue, 'pt-BR');
        return sortDirection === 'asc' ? comparison : -comparison;
      }

      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return sortDirection === 'asc' ? aValue - bValue : bValue - aValue;
      }

      if (aValue instanceof Date && bValue instanceof Date) {
        return sortDirection === 'asc' 
          ? aValue.getTime() - bValue.getTime()
          : bValue.getTime() - aValue.getTime();
      }

      return 0;
    });
  }, [data, sortField, sortDirection]);
  if (loading) {
    return (
      <TableContainer>
        <LoadingState>Carregando...</LoadingState>
      </TableContainer>
    );
  }

  if (data.length === 0) {
    return (
      <TableContainer>
        <EmptyState>{emptyMessage}</EmptyState>
      </TableContainer>
    );
  }

  return (
    <TableContainer>
      <TableElement>
        <TableHeader>
          <tr>
            {columns.map((column) => (
              <TableHeaderCell
                key={String(column.key)}
                $align={column.align}
                $width={column.width}
                $sortable={column.sortable}
                onClick={() => column.sortable && column.key !== 'actions' ? handleSort(column.key) : undefined}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
                  {column.title}
                  {column.sortable && column.key !== 'actions' && (
                    <SortButton>
                      {sortField === column.key ? (
                        sortDirection === 'asc' ? <HiChevronUp size={14} /> : <HiChevronDown size={14} />
                      ) : (
                        <HiChevronUp size={14} style={{ opacity: 0.3 }} />
                      )}
                    </SortButton>
                  )}
                </div>
              </TableHeaderCell>
            ))}
          </tr>
        </TableHeader>
        <TableBody>
          {sortedData.map((item, index) => (
            <TableRow
              key={index}
              $clickable={!!onRowClick}
              onClick={() => onRowClick?.(item)}
            >
              {columns.map((column) => (
                <TableCell 
                  key={String(column.key)} 
                  $align={column.align}
                  data-label={column.title}
                >
                  {column.render
                    ? column.render(item[column.key], item)
                    : item[column.key]
                  }
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </TableElement>
    </TableContainer>
  );
}