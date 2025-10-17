import React, { useEffect } from 'react';
import { HiPlus, HiPencil, HiTrash } from 'react-icons/hi';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { 
  fetchEnrollments, 
  createEnrollment,
  updateEnrollment,
  deleteEnrollment, 
  setFilters, 
  setSelectedEnrollment,
  clearError 
} from '../../store/slices/enrollmentsSlice';
import {
  openEnrollmentFormModal,
  closeEnrollmentFormModal,
  openDeleteModal,
  closeDeleteModal,
  addNotification
} from '../../store/slices/uiSlice';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { Select } from '../../components/common/Select';
import { Table } from '../../components/common/Table';
import { Modal } from '../../components/common/Modal';
import { Loading } from '../../components/common/Loading';
import { EnrollmentForm } from '../../components/forms/EnrollmentForm';
import type { Enrollment, EnrollmentFilters, CreateEnrollmentData, UpdateEnrollmentData } from '../../types';
import { theme } from '../../styles/theme';
import {
  PageContainer,
  PageHeader,
  PageTitle,
  FiltersContainer,
  TableContainer,
  ActionsContainer,
  StatusBadge,
  PersonInfo,
  CourseInfo
} from './styles';

export const EnrollmentsPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { 
    enrollments, 
    loading, 
    error, 
    filters, 
    selectedEnrollment 
  } = useAppSelector(state => state.enrollments);
  
  const { 
    enrollmentFormModal, 
    deleteModal 
  } = useAppSelector(state => state.ui);

  // Carregar inscrições quando os filtros mudarem
  useEffect(() => {
    dispatch(fetchEnrollments(filters));
  }, [dispatch, filters]);

  // Limpar erro quando componente desmontar
  useEffect(() => {
    return () => {
      dispatch(clearError());
    };
  }, [dispatch]);

  // Handlers
  const handleSearch = (field: keyof EnrollmentFilters, value: string | number | boolean) => {
    dispatch(setFilters({
      ...filters,
      [field]: value === '' ? undefined : value
    }));
  };

  const handleNewEnrollment = () => {
    dispatch(setSelectedEnrollment(null));
    dispatch(openEnrollmentFormModal({ isEditing: false }));
  };

  const handleEditEnrollment = (enrollment: Enrollment) => {
    dispatch(setSelectedEnrollment(enrollment));
    dispatch(openEnrollmentFormModal({ isEditing: true }));
  };

  const handleSaveEnrollment = async (data: CreateEnrollmentData | UpdateEnrollmentData) => {
    try {
      if (enrollmentFormModal.isEditing && selectedEnrollment) {
        await dispatch(updateEnrollment({ id: selectedEnrollment.id, data: data as UpdateEnrollmentData })).unwrap();
        dispatch(addNotification({ type: 'success', message: 'Inscrição atualizada com sucesso!' }));
      } else {
        await dispatch(createEnrollment(data as CreateEnrollmentData)).unwrap();
        dispatch(addNotification({ type: 'success', message: 'Inscrição criada com sucesso!' }));
      }
      dispatch(closeEnrollmentFormModal());
    } catch (error: any) {
      console.log('Erro capturado:', error);
      const message = error?.message || error?.error || 'Erro ao salvar inscrição';
      dispatch(addNotification({ 
        type: 'error', 
        message: message
      }));
    }
  };

  const handleDelete = async () => {
    if (!selectedEnrollment) return;

    try {
      await dispatch(deleteEnrollment(selectedEnrollment.id)).unwrap();
      dispatch(addNotification({ type: 'success', message: 'Inscrição excluída com sucesso!' }));
      dispatch(closeDeleteModal());
      dispatch(setSelectedEnrollment(null));
    } catch (error: any) {
      dispatch(addNotification({ 
        type: 'error', 
        message: error?.message || 'Erro ao excluir inscrição' 
      }));
    }
  };

  const handleDeleteClick = (enrollment: Enrollment) => {
    dispatch(setSelectedEnrollment(enrollment));
    dispatch(openDeleteModal('enrollment'));
  };

  const getStatusLabel = (active: boolean) => {
    return active ? 'Ativo' : 'Inativo';
  };

  // Preparar dados com campos virtuais para ordenação
  const enrollmentsWithSortFields = enrollments.map(enrollment => ({
    ...enrollment,
    personName: enrollment.person?.name || '',
    courseName: enrollment.course?.name || '',
    statusText: enrollment.active ? 'Ativo' : 'Inativo'
  }));

  // Colunas da tabela
  const columns = [
    {
      key: 'personName' as any,
      title: 'Pessoa',
      sortable: true,
      render: (_: any, enrollment: Enrollment) => (
        <PersonInfo>
          <div style={{ fontWeight: theme.typography.fontWeight.medium }}>
            {enrollment.person?.name || 'Carregando...'}
          </div>
          <div style={{ fontSize: theme.typography.fontSize.sm, color: theme.colors.gray600 }}>
            {enrollment.person?.email || ''}
          </div>
        </PersonInfo>
      )
    },
    {
      key: 'courseName' as any,
      title: 'Curso',
      sortable: true,
      render: (_: any, enrollment: Enrollment) => (
        <CourseInfo>
          <div style={{ fontWeight: theme.typography.fontWeight.medium }}>
            {enrollment.course?.name || 'Carregando...'}
          </div>
          <div style={{ fontSize: theme.typography.fontSize.sm, color: theme.colors.gray600 }}>
            {enrollment.course?.workload}h
          </div>
        </CourseInfo>
      )
    },
    {
      key: 'statusText' as any,
      title: 'Status',
      sortable: true,
      render: (_: any, enrollment: Enrollment) => (
        <StatusBadge status={enrollment.active ? 'active' : 'inactive'}>
          {getStatusLabel(enrollment.active)}
        </StatusBadge>
      )
    },
    {
      key: 'grade' as keyof Enrollment,
      title: 'Nota',
      sortable: true,
      render: (value: number | null | undefined) => (
        <div style={{ fontWeight: theme.typography.fontWeight.medium }}>
          {value !== null && value !== undefined ? value.toFixed(1) : '-'}
        </div>
      )
    },
    {
      key: 'enrollmentDate' as keyof Enrollment,
      title: 'Data de Inscrição',
      sortable: true,
      render: (value: string) => new Date(value).toLocaleDateString('pt-BR')
    },
    {
      key: 'actions' as keyof Enrollment,
      title: 'Ações',
      sortable: false,
      render: (_: any, enrollment: Enrollment) => (
        <ActionsContainer>
          <Button size="sm" variant="secondary" onClick={() => handleEditEnrollment(enrollment)}>
            <HiPencil size={16} />
          </Button>
          <Button
            size="sm"
            variant="danger"
            onClick={() => handleDeleteClick(enrollment)}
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
        <PageTitle>Inscrições</PageTitle>
        <Button variant="primary" onClick={handleNewEnrollment}>
          <HiPlus size={16} />
          Nova Inscrição
        </Button>
      </PageHeader>

      <FiltersContainer>
        <Input
          placeholder="Buscar por pessoa..."
          value={filters.personName || ''}
          onChange={(e) => handleSearch('personName', e.target.value)}
          fullWidth
        />
        <Input
          placeholder="Buscar por CPF..."
          value={filters.personCpf || ''}
          onChange={(e) => handleSearch('personCpf', e.target.value)}
          fullWidth
        />
        <Input
          placeholder="Buscar por curso..."
          value={filters.courseName || ''}
          onChange={(e) => handleSearch('courseName', e.target.value)}
          fullWidth
        />
        <Select
          placeholder="Status da inscrição"
          value={filters.active === undefined ? '' : String(filters.active)}
          onChange={(value) => {
            if (value === '') {
              handleSearch('active', '');
            } else {
              handleSearch('active', value);
            }
          }}
          options={[
            { value: '', label: 'Todos os status' },
            { value: 'true', label: 'Ativos' },
            { value: 'false', label: 'Inativos' }
          ]}
        />
        <Input
          type="date"
          label="Data de inscrição"
          value={filters.enrollmentDate || ''}
          onChange={(e) => handleSearch('enrollmentDate', e.target.value)}
        />
      </FiltersContainer>

      <TableContainer>
        {loading ? (
          <Loading text="Carregando inscrições..." />
        ) : (
          <Table
            data={enrollmentsWithSortFields}
            columns={columns}
            emptyMessage="Nenhuma inscrição encontrada"
          />
        )}
      </TableContainer>

      {/* Modal de confirmação de exclusão */}
      <Modal
        isOpen={deleteModal.isOpen && deleteModal.type === 'enrollment'}
        onClose={() => {
          dispatch(closeDeleteModal());
          dispatch(setSelectedEnrollment(null));
        }}
        title="Confirmar Exclusão"
        size="sm"
      >
        <div style={{ marginBottom: theme.spacing.lg }}>
          <p>Tem certeza que deseja excluir esta inscrição?</p>
          <p style={{ color: theme.colors.danger, fontSize: theme.typography.fontSize.sm }}>
            Esta ação não pode ser desfeita.
          </p>
        </div>
        <div style={{ display: 'flex', gap: theme.spacing.md, justifyContent: 'flex-end' }}>
          <Button
            variant="secondary"
            onClick={() => {
              dispatch(closeDeleteModal());
              dispatch(setSelectedEnrollment(null));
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
      <EnrollmentForm
        isOpen={enrollmentFormModal.isOpen}
        onClose={() => {
          dispatch(closeEnrollmentFormModal());
          dispatch(setSelectedEnrollment(null));
        }}
        enrollment={selectedEnrollment || undefined}
        onSave={handleSaveEnrollment}
        title={enrollmentFormModal.isEditing ? 'Editar Inscrição' : 'Nova Inscrição'}
      />
    </PageContainer>
  );
};
