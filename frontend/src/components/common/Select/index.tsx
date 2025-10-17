import React from 'react';
import styled from 'styled-components';
import { theme } from '../../../styles/theme';

interface SelectOption {
  value: string | number | boolean;
  label: string;
}

interface SelectProps {
  placeholder?: string;
  value?: string | number | boolean;
  onChange?: (value: string | number | boolean) => void;
  options: SelectOption[];
  fullWidth?: boolean;
  disabled?: boolean;
}

const StyledSelect = styled.select<{ $fullWidth?: boolean }>`
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  border: 2px solid ${theme.colors.gray300};
  border-radius: ${theme.borderRadius.md};
  font-size: ${theme.typography.fontSize.md};
  font-family: ${theme.typography.fontFamily};
  background-color: ${theme.colors.white};
  color: ${theme.colors.gray400};
  transition: all 0.2s ease;
  width: ${props => props.$fullWidth ? '100%' : 'auto'};
  min-width: 150px;

  &:focus {
    outline: none;
    border-color: ${theme.colors.primary};
    box-shadow: 0 0 0 3px ${theme.colors.primary}20;
    color: ${theme.colors.gray800};
  }

  &:disabled {
    background-color: ${theme.colors.gray200};
    color: ${theme.colors.gray500};
    cursor: not-allowed;
  }

  option {
    padding: ${theme.spacing.sm};
    color: ${theme.colors.gray800};
  }
`;

export const Select: React.FC<SelectProps> = ({
  placeholder,
  value,
  onChange,
  options,
  fullWidth = false,
  disabled = false
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedValue = e.target.value;
    
    // Converter para o tipo apropriado
    let convertedValue: string | number | boolean = selectedValue;
    
    // Se for um número, converter
    if (!isNaN(Number(selectedValue)) && selectedValue !== '') {
      convertedValue = Number(selectedValue);
    }
    
    // Se for boolean, converter
    if (selectedValue === 'true') {
      convertedValue = true;
    } else if (selectedValue === 'false') {
      convertedValue = false;
    }
    
    onChange?.(convertedValue);
  };

  return (
    <StyledSelect
      value={value === undefined ? '' : String(value)}
      onChange={handleChange}
      $fullWidth={fullWidth}
      disabled={disabled}
    >
      {placeholder && (
        <option value="" disabled>
          {placeholder}
        </option>
      )}
      {options.map((option) => (
        <option key={String(option.value)} value={String(option.value)}>
          {option.label}
        </option>
      ))}
    </StyledSelect>
  );
};
