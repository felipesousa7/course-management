import { configureStore } from '@reduxjs/toolkit';
import { peopleSlice } from './slices/peopleSlice';
import { coursesSlice } from './slices/coursesSlice';
import { enrollmentsSlice } from './slices/enrollmentsSlice';
import { uiSlice } from './slices/uiSlice';
import authReducer from './slices/authSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    people: peopleSlice.reducer,
    courses: coursesSlice.reducer,
    enrollments: enrollmentsSlice.reducer,
    ui: uiSlice.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
