import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { HiSave, HiX } from 'react-icons/hi';
import { Button } from '../../common/Button';
import { Input } from '../../common/Input';
import { Modal } from '../../common/Modal';
import type { Course, CreateCourseData, UpdateCourseData } from '../../../types';
import { FormContainer, FormRow, FormActions } from './styles';

interface CourseFormProps {
  isOpen: boolean;
  onClose: () => void;
  course?: Course;
  onSave: (data: CreateCourseData | UpdateCourseData) => Promise<void>;
  title: string;
}

export const CourseForm: React.FC<CourseFormProps> = ({
  isOpen,
  onClose,
  course,
  onSave,
  title
}) => {
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset, setValue } = useForm<CreateCourseData>({
    defaultValues: {
      name: '',
      description: '',
      workload: 0,
      startDate: '',
      endDate: ''
    }
  });

  // Carregar dados do curso quando o modal abrir para edição
  useEffect(() => {
    if (course && isOpen) {
      setValue('name', course.name);
      setValue('description', course.description || '');
      setValue('workload', course.workload);
      setValue('startDate', course.startDate ? course.startDate.split('T')[0] : '');
      setValue('endDate', course.endDate ? course.endDate.split('T')[0] : '');
    } else if (isOpen) {
      // Limpar formulário quando criar novo curso
      reset({
        name: '',
        description: '',
        workload: 0,
        startDate: '',
        endDate: ''
      });
    }
  }, [course, isOpen, setValue, reset]);

  const onSubmit = async (data: CreateCourseData) => {
    try {
      setLoading(true);
      await onSave(data);
      reset();
      onClose();
    } catch (error) {
      console.error('Erro ao salvar curso:', error);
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
              label="Nome do Curso *"
              placeholder="Digite o nome do curso"
              {...register('name', {
                required: 'Nome do curso é obrigatório',
                minLength: { value: 3, message: 'Nome deve ter pelo menos 3 caracteres' }
              })}
              error={errors.name?.message}
              fullWidth
            />
            <Input
              label="Carga Horária (horas) *"
              type="number"
              placeholder="Digite a carga horária"
              {...register('workload', {
                required: 'Carga horária é obrigatória',
                min: { value: 1, message: 'Carga horária deve ser pelo menos 1 hora' }
              })}
              error={errors.workload?.message}
              fullWidth
            />
          </FormRow>

          <Input
            label="Descrição"
            placeholder="Digite uma descrição do curso"
            {...register('description')}
            error={errors.description?.message}
            fullWidth
          />

          <FormRow>
            <Input
              label="Data de Início"
              type="date"
              {...register('startDate')}
              error={errors.startDate?.message}
              fullWidth
            />
            <Input
              label="Data de Término"
              type="date"
              {...register('endDate')}
              error={errors.endDate?.message}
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
