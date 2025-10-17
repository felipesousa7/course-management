import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { enrollmentService } from '../../services/enrollmentService';
import type { Enrollment, EnrollmentFilters, CreateEnrollmentData, UpdateEnrollmentData } from '../../types';

// Estado inicial
interface EnrollmentsState {
  enrollments: Enrollment[];
  loading: boolean;
  error: string | null;
  filters: EnrollmentFilters;
  selectedEnrollment: Enrollment | null;
}

const initialState: EnrollmentsState = {
  enrollments: [],
  loading: false,
  error: null,
  filters: {},
  selectedEnrollment: null,
};

// Async thunks
export const fetchEnrollments = createAsyncThunk(
  'enrollments/fetchEnrollments',
  async (filters: EnrollmentFilters = {}) => {
    const response = await enrollmentService.getAll(filters);
    return response.data || [];
  }
);

export const fetchEnrollmentById = createAsyncThunk(
  'enrollments/fetchEnrollmentById',
  async (id: number) => {
    const response = await enrollmentService.getById(id);
    return response.data;
  }
);

export const createEnrollment = createAsyncThunk(
  'enrollments/createEnrollment',
  async (enrollmentData: CreateEnrollmentData) => {
    const response = await enrollmentService.create(enrollmentData);
    return response.data;
  }
);

export const updateEnrollment = createAsyncThunk(
  'enrollments/updateEnrollment',
  async ({ id, data }: { id: number; data: UpdateEnrollmentData }) => {
    const response = await enrollmentService.update(id, data);
    return response.data;
  }
);

export const deleteEnrollment = createAsyncThunk(
  'enrollments/deleteEnrollment',
  async (id: number) => {
    await enrollmentService.delete(id);
    return id;
  }
);

// Slice
export const enrollmentsSlice = createSlice({
  name: 'enrollments',
  initialState,
  reducers: {
    setFilters: (state, action: PayloadAction<EnrollmentFilters>) => {
      state.filters = action.payload;
    },
    setSelectedEnrollment: (state, action: PayloadAction<Enrollment | null>) => {
      state.selectedEnrollment = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
    clearEnrollments: (state) => {
      state.enrollments = [];
      state.selectedEnrollment = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch enrollments
      .addCase(fetchEnrollments.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchEnrollments.fulfilled, (state, action) => {
        state.loading = false;
        state.enrollments = action.payload;
      })
      .addCase(fetchEnrollments.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Erro ao carregar inscrições';
      })
      
      // Fetch enrollment by ID
      .addCase(fetchEnrollmentById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchEnrollmentById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedEnrollment = action.payload || null;
      })
      .addCase(fetchEnrollmentById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Erro ao carregar inscrição';
      })
      
      // Create enrollment
      .addCase(createEnrollment.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createEnrollment.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload) {
          state.enrollments.push(action.payload);
        }
      })
      .addCase(createEnrollment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Erro ao criar inscrição';
      })
      
      // Update enrollment
      .addCase(updateEnrollment.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateEnrollment.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload) {
          const payload = action.payload;
          const index = state.enrollments.findIndex(enrollment => enrollment.id === payload.id);
          if (index !== -1) {
            state.enrollments[index] = payload;
          }
          if (state.selectedEnrollment?.id === payload.id) {
            state.selectedEnrollment = payload;
          }
        }
      })
      .addCase(updateEnrollment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Erro ao atualizar inscrição';
      })
      
      // Delete enrollment
      .addCase(deleteEnrollment.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteEnrollment.fulfilled, (state, action) => {
        state.loading = false;
        state.enrollments = state.enrollments.filter(enrollment => enrollment.id !== action.payload);
        if (state.selectedEnrollment?.id === action.payload) {
          state.selectedEnrollment = null;
        }
      })
      .addCase(deleteEnrollment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Erro ao excluir inscrição';
      });
  },
});

export const { setFilters, setSelectedEnrollment, clearError, clearEnrollments } = enrollmentsSlice.actions;
export default enrollmentsSlice.reducer;
