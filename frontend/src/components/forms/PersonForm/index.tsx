import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { HiSave, HiX } from 'react-icons/hi';
import { Button } from '../../common/Button';
import { Input } from '../../common/Input';
import { Modal } from '../../common/Modal';
import type { Person, CreatePersonData, UpdatePersonData } from '../../../types';
import { FormContainer, FormRow, FormActions } from './styles';

interface PersonFormProps {
  isOpen: boolean;
  onClose: () => void;
  person?: Person;
  onSave: (data: CreatePersonData | UpdatePersonData) => Promise<void>;
  title: string;
}

export const PersonForm: React.FC<PersonFormProps> = ({
  isOpen,
  onClose,
  person,
  onSave,
  title
}) => {
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset, setValue } = useForm<CreatePersonData>({
    defaultValues: {
      name: '',
      email: '',
      cpf: ''
    }
  });

  // Carregar dados da pessoa quando o modal abrir para edição
  useEffect(() => {
    if (person && isOpen) {
      setValue('name', person.name);
      setValue('email', person.email);
      setValue('cpf', person.cpf);
    } else if (isOpen) {
      // Limpar formulário quando criar nova pessoa
      reset({
        name: '',
        email: '',
        cpf: ''
      });
    }
  }, [person, isOpen, setValue, reset]);

  const onSubmit = async (data: CreatePersonData) => {
    try {
      setLoading(true);
      await onSave(data);
      reset();
      onClose();
    } catch (error) {
      console.error('Erro ao salvar pessoa:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={title}
      size="md"
    >
      <form onSubmit={handleSubmit(onSubmit)}>
        <FormContainer>
          <FormRow>
            <Input
              label="Nome *"
              placeholder="Digite o nome completo"
              {...register('name', { 
                required: 'Nome é obrigatório',
                minLength: { value: 2, message: 'Nome deve ter pelo menos 2 caracteres' }
              })}
              error={errors.name?.message}
              fullWidth
            />
          </FormRow>

          <FormRow>
            <Input
              label="Email *"
              type="email"
              placeholder="Digite o email"
              {...register('email', { 
                required: 'Email é obrigatório',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Email inválido'
                }
              })}
              error={errors.email?.message}
              fullWidth
            />
          </FormRow>

          <FormRow>
            <Input
              label="CPF *"
              placeholder="Digite o CPF (apenas números)"
              {...register('cpf', { 
                required: 'CPF é obrigatório',
                pattern: {
                  value: /^\d{11}$/,
                  message: 'CPF deve ter 11 dígitos'
                }
              })}
              error={errors.cpf?.message}
              fullWidth
            />
          </FormRow>

          <FormActions>
            <Button 
              type="button" 
              variant="secondary" 
              onClick={handleClose}
              disabled={loading}
            >
              <HiX size={16} />
              Cancelar
            </Button>
            <Button 
              type="submit" 
              variant="primary"
              loading={loading}
            >
              <HiSave size={16} />
              Salvar
            </Button>
          </FormActions>
        </FormContainer>
      </form>
    </Modal>
  );
};