import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { personService } from '../../services/personService';
import type { Person, PersonFilters, CreatePersonData, UpdatePersonData } from '../../types';

// Estado inicial
interface PeopleState {
  people: Person[];
  loading: boolean;
  error: string | null;
  filters: PersonFilters;
  selectedPerson: Person | null;
}

const initialState: PeopleState = {
  people: [],
  loading: false,
  error: null,
  filters: {},
  selectedPerson: null,
};

// Async thunks
export const fetchPeople = createAsyncThunk(
  'people/fetchPeople',
  async (filters: PersonFilters = {}) => {
    const response = await personService.getAll(filters);
    return response.data || [];
  }
);

export const fetchPersonById = createAsyncThunk(
  'people/fetchPersonById',
  async (id: number) => {
    const response = await personService.getById(id);
    return response.data;
  }
);

export const createPerson = createAsyncThunk(
  'people/createPerson',
  async (personData: CreatePersonData) => {
    const response = await personService.create(personData);
    return response.data;
  }
);

export const updatePerson = createAsyncThunk(
  'people/updatePerson',
  async ({ id, data }: { id: number; data: UpdatePersonData }) => {
    const response = await personService.update(id, data);
    return response.data;
  }
);

export const deletePerson = createAsyncThunk(
  'people/deletePerson',
  async (id: number) => {
    await personService.delete(id);
    return id;
  }
);

// Slice
export const peopleSlice = createSlice({
  name: 'people',
  initialState,
  reducers: {
    setFilters: (state, action: PayloadAction<PersonFilters>) => {
      state.filters = action.payload;
    },
    setSelectedPerson: (state, action: PayloadAction<Person | null>) => {
      state.selectedPerson = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
    clearPeople: (state) => {
      state.people = [];
      state.selectedPerson = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch people
      .addCase(fetchPeople.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPeople.fulfilled, (state, action) => {
        state.loading = false;
        state.people = action.payload;
      })
      .addCase(fetchPeople.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Erro ao carregar pessoas';
      })
      
      // Fetch person by ID
      .addCase(fetchPersonById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPersonById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedPerson = action.payload || null;
      })
      .addCase(fetchPersonById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Erro ao carregar pessoa';
      })
      
      // Create person
      .addCase(createPerson.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createPerson.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload) {
          state.people.push(action.payload);
        }
      })
      .addCase(createPerson.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Erro ao criar pessoa';
      })
      
      // Update person
      .addCase(updatePerson.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updatePerson.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload) {
          const payload = action.payload;
          const index = state.people.findIndex(person => person.id === payload.id);
          if (index !== -1) {
            state.people[index] = payload;
          }
          if (state.selectedPerson?.id === payload.id) {
            state.selectedPerson = payload;
          }
        }
      })
      .addCase(updatePerson.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Erro ao atualizar pessoa';
      })
      
      // Delete person
      .addCase(deletePerson.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deletePerson.fulfilled, (state, action) => {
        state.loading = false;
        state.people = state.people.filter(person => person.id !== action.payload);
        if (state.selectedPerson?.id === action.payload) {
          state.selectedPerson = null;
        }
      })
      .addCase(deletePerson.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Erro ao excluir pessoa';
      });
  },
});

export const { setFilters, setSelectedPerson, clearError, clearPeople } = peopleSlice.actions;
export default peopleSlice.reducer;
