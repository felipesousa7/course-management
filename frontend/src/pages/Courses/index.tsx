import React, { useEffect } from 'react';
import { HiPlus, HiPencil, HiTrash } from 'react-icons/hi';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { 
  fetchCourses, 
  createCourse,
  updateCourse,
  deleteCourse, 
  setFilters, 
  setSelectedCourse,
  clearError 
} from '../../store/slices/coursesSlice';
import {
  openCourseFormModal,
  closeCourseFormModal,
  openDeleteModal,
  closeDeleteModal,
  addNotification
} from '../../store/slices/uiSlice';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { Table } from '../../components/common/Table';
import { Modal } from '../../components/common/Modal';
import { Loading } from '../../components/common/Loading';
import { CourseForm } from '../../components/forms/CourseForm';
import type { Course, CourseFilters, CreateCourseData, UpdateCourseData } from '../../types';
import { theme } from '../../styles/theme';
import {
  PageContainer,
  PageHeader,
  PageTitle,
  FiltersContainer,
  TableContainer,
  ActionsContainer
} from './styles';

export const CoursesPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { 
    courses, 
    loading, 
    error, 
    filters, 
    selectedCourse 
  } = useAppSelector(state => state.courses);
  
  const { 
    courseFormModal, 
    deleteModal 
  } = useAppSelector(state => state.ui);

  // Carregar cursos quando os filtros mudarem
  useEffect(() => {
    dispatch(fetchCourses(filters));
  }, [dispatch, filters]);

  // Limpar erro quando componente desmontar
  useEffect(() => {
    return () => {
      dispatch(clearError());
    };
  }, [dispatch]);

  // Handlers
  const handleSearch = (field: keyof CourseFilters, value: string | number) => {
    dispatch(setFilters({
      ...filters,
      [field]: value || undefined
    }));
  };

  const handleNewCourse = () => {
    dispatch(setSelectedCourse(null));
    dispatch(openCourseFormModal({ isEditing: false }));
  };

  const handleEditCourse = (course: Course) => {
    dispatch(setSelectedCourse(course));
    dispatch(openCourseFormModal({ isEditing: true }));
  };

  const handleSaveCourse = async (data: CreateCourseData | UpdateCourseData) => {
    try {
      if (courseFormModal.isEditing && selectedCourse) {
        await dispatch(updateCourse({ id: selectedCourse.id, data: data as UpdateCourseData })).unwrap();
        dispatch(addNotification({ type: 'success', message: 'Curso atualizado com sucesso!' }));
      } else {
        await dispatch(createCourse(data as CreateCourseData)).unwrap();
        dispatch(addNotification({ type: 'success', message: 'Curso criado com sucesso!' }));
      }
      dispatch(closeCourseFormModal());
    } catch (error: any) {
      console.log('Erro capturado:', error);
      const message = error?.message || error?.error || 'Erro ao salvar curso';
      dispatch(addNotification({ 
        type: 'error', 
        message: message
      }));
    }
  };

  const handleDelete = async () => {
    if (!selectedCourse) return;

    try {
      await dispatch(deleteCourse(selectedCourse.id)).unwrap();
      dispatch(addNotification({ type: 'success', message: 'Curso excluído com sucesso!' }));
      dispatch(closeDeleteModal());
      dispatch(setSelectedCourse(null));
    } catch (error: any) {
      dispatch(addNotification({ 
        type: 'error', 
        message: error?.message || 'Erro ao excluir curso' 
      }));
    }
  };

  const handleDeleteClick = (course: Course) => {
    dispatch(setSelectedCourse(course));
    dispatch(openDeleteModal('course'));
  };

  // Colunas da tabela
  const columns = [
    {
      key: 'name' as keyof Course,
      title: 'Nome do Curso',
      sortable: true,
      render: (value: string, course: Course) => (
        <div>
          <div style={{ fontWeight: theme.typography.fontWeight.medium }}>
            {value}
          </div>
          {course.description && (
            <div style={{ fontSize: theme.typography.fontSize.sm, color: theme.colors.gray600 }}>
              {course.description}
            </div>
          )}
        </div>
      )
    },
    {
      key: 'workload' as keyof Course,
      title: 'Carga Horária',
      sortable: true,
      render: (value: number) => `${value}h`
    },
    {
      key: 'startDate' as keyof Course,
      title: 'Data de Início',
      sortable: true,
      render: (value: string | undefined) => (
        <div>
          {value ? new Date(value).toLocaleDateString('pt-BR') : '-'}
        </div>
      )
    },
    {
      key: 'endDate' as keyof Course,
      title: 'Data de Término',
      sortable: true,
      render: (value: string | undefined) => (
        <div>
          {value ? new Date(value).toLocaleDateString('pt-BR') : '-'}
        </div>
      )
    },
    {
      key: 'actions' as keyof Course,
      title: 'Ações',
      sortable: false,
      render: (_: any, course: Course) => (
        <ActionsContainer>
          <Button size="sm" variant="secondary" onClick={() => handleEditCourse(course)}>
            <HiPencil size={16} />
          </Button>
          <Button
            size="sm"
            variant="danger"
            onClick={() => handleDeleteClick(course)}
          >
            <HiTrash size={16} />
          </Button>
        </ActionsContainer>
      )
    }
  ];

  return (
    <PageContainer>
      <PageHeader>
        <PageTitle>Cursos</PageTitle>
        <Button variant="primary" onClick={handleNewCourse}>
          <HiPlus size={16} />
          Novo Curso
        </Button>
      </PageHeader>

      <FiltersContainer>
        <Input
          placeholder="Buscar por nome..."
          value={filters.name || ''}
          onChange={(e) => handleSearch('name', e.target.value)}
          fullWidth
        />
        <Input
          placeholder="Buscar por descrição..."
          value={filters.description || ''}
          onChange={(e) => handleSearch('description', e.target.value)}
          fullWidth
        />
        <Input
          type="number"
          placeholder="Carga horária mínima"
          value={filters.minWorkload || ''}
          onChange={(e) => handleSearch('minWorkload', e.target.value)}
        />
        <Input
          type="number"
          placeholder="Carga horária máxima"
          value={filters.maxWorkload || ''}
          onChange={(e) => handleSearch('maxWorkload', e.target.value)}
        />
        <Input
          type="date"
          label="Data de início"
          value={filters.startDate || ''}
          onChange={(e) => handleSearch('startDate', e.target.value)}
        />
        <Input
          type="date"
          label="Data de término"
          value={filters.endDate || ''}
          onChange={(e) => handleSearch('endDate', e.target.value)}
        />
      </FiltersContainer>

      <TableContainer>
        {loading ? (
          <Loading text="Carregando cursos..." />
        ) : (
          <Table
            data={courses}
            columns={columns}
            emptyMessage="Nenhum curso encontrado"
          />
        )}
      </TableContainer>

      {/* Modal de confirmação de exclusão */}
      <Modal
        isOpen={deleteModal.isOpen && deleteModal.type === 'course'}
        onClose={() => {
          dispatch(closeDeleteModal());
          dispatch(setSelectedCourse(null));
        }}
        title="Confirmar Exclusão"
        size="sm"
      >
        <div style={{ marginBottom: theme.spacing.lg }}>
          <p>Tem certeza que deseja excluir o curso <strong>{selectedCourse?.name}</strong>?</p>
          <p style={{ color: theme.colors.warning, fontSize: theme.typography.fontSize.sm, fontWeight: theme.typography.fontWeight.medium }}>
            As inscrições relacionadas a este curso serão removidas automaticamente.
          </p>
          <p style={{ color: theme.colors.danger, fontSize: theme.typography.fontSize.sm }}>
            Esta ação não pode ser desfeita.
          </p>
        </div>
        <div style={{ display: 'flex', gap: theme.spacing.md, justifyContent: 'flex-end' }}>
          <Button
            variant="secondary"
            onClick={() => {
              dispatch(closeDeleteModal());
              dispatch(setSelectedCourse(null));
            }}
          >
            Cancelar
          </Button>
          <Button variant="danger" onClick={handleDelete}>
            Excluir
          </Button>
        </div>
      </Modal>

      {/* Modal do formulário */}
      <CourseForm
        isOpen={courseFormModal.isOpen}
        onClose={() => {
          dispatch(closeCourseFormModal());
          dispatch(setSelectedCourse(null));
        }}
        course={selectedCourse || undefined}
        onSave={handleSaveCourse}
        title={courseFormModal.isEditing ? 'Editar Curso' : 'Novo Curso'}
      />
    </PageContainer>
  );
};
