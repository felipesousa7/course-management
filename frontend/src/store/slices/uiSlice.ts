import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

// Estado inicial
interface UIState {
  // Modais
  personFormModal: {
    isOpen: boolean;
    isEditing: boolean;
  };
  courseFormModal: {
    isOpen: boolean;
    isEditing: boolean;
  };
  enrollmentFormModal: {
    isOpen: boolean;
    isEditing: boolean;
  };
  deleteModal: {
    isOpen: boolean;
    type: 'person' | 'course' | 'enrollment' | null;
  };
  
  // Loading global
  globalLoading: boolean;
  
  // Notificações
  notifications: Array<{
    id: string;
    type: 'success' | 'error' | 'info' | 'warning';
    message: string;
    timestamp: number;
  }>;
  
  // Sidebar
  sidebarCollapsed: boolean;
}

const initialState: UIState = {
  personFormModal: {
    isOpen: false,
    isEditing: false,
  },
  courseFormModal: {
    isOpen: false,
    isEditing: false,
  },
  enrollmentFormModal: {
    isOpen: false,
    isEditing: false,
  },
  deleteModal: {
    isOpen: false,
    type: null,
  },
  globalLoading: false,
  notifications: [],
  sidebarCollapsed: false,
};

// Slice
export const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    // Person Form Modal
    openPersonFormModal: (state, action: PayloadAction<{ isEditing: boolean }>) => {
      state.personFormModal = {
        isOpen: true,
        isEditing: action.payload.isEditing,
      };
    },
    closePersonFormModal: (state) => {
      state.personFormModal = {
        isOpen: false,
        isEditing: false,
      };
    },
    
    // Course Form Modal
    openCourseFormModal: (state, action: PayloadAction<{ isEditing: boolean }>) => {
      state.courseFormModal = {
        isOpen: true,
        isEditing: action.payload.isEditing,
      };
    },
    closeCourseFormModal: (state) => {
      state.courseFormModal = {
        isOpen: false,
        isEditing: false,
      };
    },
    
    // Enrollment Form Modal
    openEnrollmentFormModal: (state, action: PayloadAction<{ isEditing: boolean }>) => {
      state.enrollmentFormModal = {
        isOpen: true,
        isEditing: action.payload.isEditing,
      };
    },
    closeEnrollmentFormModal: (state) => {
      state.enrollmentFormModal = {
        isOpen: false,
        isEditing: false,
      };
    },
    
    // Delete Modal
    openDeleteModal: (state, action: PayloadAction<'person' | 'course' | 'enrollment'>) => {
      state.deleteModal = {
        isOpen: true,
        type: action.payload,
      };
    },
    closeDeleteModal: (state) => {
      state.deleteModal = {
        isOpen: false,
        type: null,
      };
    },
    
    // Global Loading
    setGlobalLoading: (state, action: PayloadAction<boolean>) => {
      state.globalLoading = action.payload;
    },
    
    // Notifications
    addNotification: (state, action: PayloadAction<{
      type: 'success' | 'error' | 'info' | 'warning';
      message: string;
    }>) => {
      const notification = {
        id: Date.now().toString(),
        type: action.payload.type,
        message: action.payload.message,
        timestamp: Date.now(),
      };
      state.notifications.push(notification);
    },
    removeNotification: (state, action: PayloadAction<string>) => {
      state.notifications = state.notifications.filter(
        notification => notification.id !== action.payload
      );
    },
    clearNotifications: (state) => {
      state.notifications = [];
    },
    
    // Sidebar
    toggleSidebar: (state) => {
      state.sidebarCollapsed = !state.sidebarCollapsed;
    },
    setSidebarCollapsed: (state, action: PayloadAction<boolean>) => {
      state.sidebarCollapsed = action.payload;
    },
  },
});

export const {
  // Person Form Modal
  openPersonFormModal,
  closePersonFormModal,
  
  // Course Form Modal
  openCourseFormModal,
  closeCourseFormModal,
  
  // Enrollment Form Modal
  openEnrollmentFormModal,
  closeEnrollmentFormModal,
  
  // Delete Modal
  openDeleteModal,
  closeDeleteModal,
  
  // Global Loading
  setGlobalLoading,
  
  // Notifications
  addNotification,
  removeNotification,
  clearNotifications,
  
  // Sidebar
  toggleSidebar,
  setSidebarCollapsed,
} = uiSlice.actions;

export default uiSlice.reducer;
