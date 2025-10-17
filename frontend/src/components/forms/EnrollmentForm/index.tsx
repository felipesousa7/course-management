import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { HiSave, HiX } from 'react-icons/hi';
import { Button } from '../../common/Button';
import { Modal } from '../../common/Modal';
import { personService } from '../../../services/personService';
import { courseService } from '../../../services/courseService';
import type { Enrollment, CreateEnrollmentData, UpdateEnrollmentData, Person, Course } from '../../../types';
import { FormContainer, FormRow, FormActions, SelectField, SelectLabel, Select, ErrorMessage } from './styles';

interface EnrollmentFormProps {
  isOpen: boolean;
  onClose: () => void;
  enrollment?: Enrollment;
  onSave: (data: CreateEnrollmentData | UpdateEnrollmentData) => Promise<void>;
  title: string;
}

export const EnrollmentForm: React.FC<EnrollmentFormProps> = ({
  isOpen,
  onClose,
  enrollment,
  onSave,
  title
}) => {
  const [loading, setLoading] = useState(false);
  const [people, setPeople] = useState<Person[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [loadingData, setLoadingData] = useState(true);

  const { register, handleSubmit, formState: { errors }, reset, watch, setValue } = useForm<CreateEnrollmentData>({
    defaultValues: {
      personId: undefined,
      courseId: undefined,
      active: true,
      grade: undefined
    }
  });

  // Carregar dados da inscrição quando o modal abrir para edição
  useEffect(() => {
    if (enrollment && isOpen) {
      setValue('personId', enrollment.personId);
      setValue('courseId', enrollment.courseId);
      setValue('active', enrollment.active);
      setValue('grade', enrollment.grade);
    } else if (isOpen) {
      // Limpar formulário quando criar nova inscrição
      reset({
        personId: undefined,
        courseId: undefined,
        active: true,
        grade: undefined
      });
    }
  }, [enrollment, isOpen, setValue, reset]);

  // Carregar dados necessários
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoadingData(true);
        const [peopleResponse, coursesResponse] = await Promise.all([
          personService.getAll(),
          courseService.getAll()
        ]);
        setPeople(peopleResponse.data || []);
        setCourses(coursesResponse.data || []);
      } catch (error) {
        console.error('Erro ao carregar dados:', error);
      } finally {
        setLoadingData(false);
      }
    };

    if (isOpen) {
      loadData();
    }
  }, [isOpen]);

  const onSubmit = async (data: CreateEnrollmentData) => {
    try {
      setLoading(true);
      
      // Converter IDs para número
      const processedData = {
        ...data,
        personId: Number(data.personId),
        courseId: Number(data.courseId)
      };
      
      await onSave(processedData);
      reset();
      onClose();
    } catch (error) {
      console.error('Erro ao salvar inscrição:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const selectedPersonId = watch('personId');
  const selectedCourseId = watch('courseId');
  const isEditing = !!enrollment;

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
            <SelectField>
              <SelectLabel>Pessoa *</SelectLabel>
              <Select
                {...register('personId', {
                  required: 'Pessoa é obrigatória'
                })}
                disabled={loadingData}
              >
                <option value="">Selecione uma pessoa</option>
                {people.map(person => (
                  <option key={person.id} value={person.id}>
                    {person.name} - {person.email}
                  </option>
                ))}
              </Select>
              {errors.personId && <ErrorMessage>{errors.personId.message}</ErrorMessage>}
            </SelectField>

            <SelectField>
              <SelectLabel>Curso *</SelectLabel>
              <Select
                {...register('courseId', {
                  required: 'Curso é obrigatório'
                })}
                disabled={loadingData}
              >
                <option value="">Selecione um curso</option>
                {courses.map(course => (
                  <option key={course.id} value={course.id}>
                    {course.name}
                  </option>
                ))}
              </Select>
              {errors.courseId && <ErrorMessage>{errors.courseId.message}</ErrorMessage>}
            </SelectField>
          </FormRow>

          {/* Campos adicionais apenas para edição */}
          {isEditing && (
            <>
              <FormRow>
                <SelectField>
                  <SelectLabel>Status da Inscrição</SelectLabel>
                  <Select
                    {...register('active')}
                  >
                    <option value="true">Ativo</option>
                    <option value="false">Inativo</option>
                  </Select>
                  {errors.active && <ErrorMessage>{errors.active.message}</ErrorMessage>}
                </SelectField>

                <SelectField>
                  <SelectLabel>Nota</SelectLabel>
                  <Select
                    {...register('grade', {
                      valueAsNumber: true
                    })}
                  >
                    <option value="">Sem nota</option>
                    <option value="0">0.0</option>
                    <option value="1">1.0</option>
                    <option value="2">2.0</option>
                    <option value="3">3.0</option>
                    <option value="4">4.0</option>
                    <option value="5">5.0</option>
                    <option value="6">6.0</option>
                    <option value="7">7.0</option>
                    <option value="8">8.0</option>
                    <option value="9">9.0</option>
                    <option value="10">10.0</option>
                  </Select>
                  {errors.grade && <ErrorMessage>{errors.grade.message}</ErrorMessage>}
                </SelectField>
              </FormRow>
            </>
          )}

          {/* Informações adicionais */}
          {selectedPersonId && selectedCourseId && (
            <div style={{ 
              padding: '16px', 
              backgroundColor: '#f8fafc', 
              borderRadius: '8px',
              fontSize: '14px',
              color: '#64748b'
            }}>
              <strong>Resumo da Inscrição:</strong>
              <br />
              Pessoa: {people.find(p => p.id === Number(selectedPersonId))?.name}
              <br />
              Curso: {courses.find(c => c.id === Number(selectedCourseId))?.name}
            </div>
          )}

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
              disabled={loadingData}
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
