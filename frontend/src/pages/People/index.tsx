import React, { useEffect } from 'react';
import { HiPlus, HiPencil, HiTrash } from 'react-icons/hi';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { 
  fetchPeople, 
  createPerson,
  updatePerson,
  deletePerson, 
  setFilters, 
  setSelectedPerson,
  clearError 
} from '../../store/slices/peopleSlice';
import {
  openPersonFormModal,
  closePersonFormModal,
  openDeleteModal,
  closeDeleteModal,
  addNotification
} from '../../store/slices/uiSlice';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { Table } from '../../components/common/Table';
import { Modal } from '../../components/common/Modal';
import { Loading } from '../../components/common/Loading';
import { PersonForm } from '../../components/forms/PersonForm';
import type { Person, PersonFilters, CreatePersonData, UpdatePersonData } from '../../types';
import { theme } from '../../styles/theme';
import {
  PageContainer,
  PageHeader,
  PageTitle,
  FiltersContainer,
  TableContainer,
  ActionsContainer
} from './styles';

export const PeoplePage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { 
    people, 
    loading, 
    error, 
    filters, 
    selectedPerson 
  } = useAppSelector(state => state.people);
  
  const { 
    personFormModal, 
    deleteModal 
  } = useAppSelector(state => state.ui);

  // Carregar pessoas quando os filtros mudarem
  useEffect(() => {
    dispatch(fetchPeople(filters));
  }, [dispatch, filters]);

  // Limpar erro quando componente desmontar
  useEffect(() => {
    return () => {
      dispatch(clearError());
    };
  }, [dispatch]);

  // Handlers
  const handleSearch = (field: keyof PersonFilters, value: string) => {
    dispatch(setFilters({
      ...filters,
      [field]: value || undefined
    }));
  };

  const handleNewPerson = () => {
    dispatch(setSelectedPerson(null));
    dispatch(openPersonFormModal({ isEditing: false }));
  };

  const handleEditPerson = (person: Person) => {
    dispatch(setSelectedPerson(person));
    dispatch(openPersonFormModal({ isEditing: true }));
  };

  const handleSavePerson = async (data: CreatePersonData | UpdatePersonData) => {
    try {
      if (personFormModal.isEditing && selectedPerson) {
        await dispatch(updatePerson({ id: selectedPerson.id, data: data as UpdatePersonData })).unwrap();
        dispatch(addNotification({ type: 'success', message: 'Pessoa atualizada com sucesso!' }));
      } else {
        await dispatch(createPerson(data as CreatePersonData)).unwrap();
        dispatch(addNotification({ type: 'success', message: 'Pessoa criada com sucesso!' }));
      }
      dispatch(closePersonFormModal());
    } catch (error: any) {
      console.log('Erro capturado:', error);
      const message = error?.message || error?.error || 'Erro ao salvar pessoa';
      dispatch(addNotification({ 
        type: 'error', 
        message: message
      }));
    }
  };

  const handleDelete = async () => {
    if (!selectedPerson) return;

    try {
      await dispatch(deletePerson(selectedPerson.id)).unwrap();
      dispatch(addNotification({ type: 'success', message: 'Pessoa excluída com sucesso!' }));
      dispatch(closeDeleteModal());
      dispatch(setSelectedPerson(null));
    } catch (error: any) {
      dispatch(addNotification({ 
        type: 'error', 
        message: error?.message || 'Erro ao excluir pessoa' 
      }));
    }
  };

  const handleDeleteClick = (person: Person) => {
    dispatch(setSelectedPerson(person));
    dispatch(openDeleteModal('person'));
  };

  // Colunas da tabela
  const columns = [
    {
      key: 'name' as keyof Person,
      title: 'Nome',
      sortable: true,
      render: (value: string) => (
        <div style={{ fontWeight: theme.typography.fontWeight.medium }}>
          {value}
        </div>
      )
    },
    {
      key: 'email' as keyof Person,
      title: 'Email',
      sortable: true,
      render: (value: string) => value
    },
    {
      key: 'cpf' as keyof Person,
      title: 'CPF',
      sortable: true,
      render: (value: string) => value.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4')
    },
    {
      key: 'actions' as keyof Person,
      title: 'Ações',
      sortable: false,
      render: (_: any, person: Person) => (
        <ActionsContainer>
          <Button size="sm" variant="secondary" onClick={() => handleEditPerson(person)}>
            <HiPencil size={16} />
          </Button>
          <Button 
            size="sm" 
            variant="danger"
            onClick={() => handleDeleteClick(person)}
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
        <PageTitle>Pessoas</PageTitle>
        <Button variant="primary" onClick={handleNewPerson}>
          <HiPlus size={16} />
          Nova Pessoa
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
          placeholder="Buscar por email..."
          value={filters.email || ''}
          onChange={(e) => handleSearch('email', e.target.value)}
          fullWidth
        />
        <Input
          placeholder="Buscar por CPF..."
          value={filters.cpf || ''}
          onChange={(e) => handleSearch('cpf', e.target.value)}
          fullWidth
        />
      </FiltersContainer>

      <TableContainer>
        {loading ? (
          <Loading text="Carregando pessoas..." />
        ) : (
          <Table
            data={people}
            columns={columns}
            emptyMessage="Nenhuma pessoa encontrada"
          />
        )}
      </TableContainer>

      {/* Modal de confirmação de exclusão */}
      <Modal
        isOpen={deleteModal.isOpen && deleteModal.type === 'person'}
        onClose={() => {
          dispatch(closeDeleteModal());
          dispatch(setSelectedPerson(null));
        }}
        title="Confirmar Exclusão"
        size="sm"
      >
        <div style={{ marginBottom: theme.spacing.lg }}>
          <p>Tem certeza que deseja excluir a pessoa <strong>{selectedPerson?.name}</strong>?</p>
          <p style={{ color: theme.colors.danger, fontSize: theme.typography.fontSize.sm }}>
            Esta ação não pode ser desfeita.
          </p>
        </div>
        <div style={{ display: 'flex', gap: theme.spacing.md, justifyContent: 'flex-end' }}>
          <Button 
            variant="secondary" 
            onClick={() => {
              dispatch(closeDeleteModal());
              dispatch(setSelectedPerson(null));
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
      <PersonForm
        isOpen={personFormModal.isOpen}
        onClose={() => {
          dispatch(closePersonFormModal());
          dispatch(setSelectedPerson(null));
        }}
        person={selectedPerson || undefined}
        onSave={handleSavePerson}
        title={personFormModal.isEditing ? 'Editar Pessoa' : 'Nova Pessoa'}
      />
    </PageContainer>
  );
};