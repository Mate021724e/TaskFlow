import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { TaskFilters, TaskSort } from '@/shared/types';

interface UiState {
  filters: TaskFilters;
  sort: TaskSort;
  modal: { type: 'create' | 'edit' | 'delete' | null; taskId: string | null };
  sidebarOpen: boolean;
}

const initialState: UiState = {
  filters: { status: '', priority: '', projectId: '', tagIds: [], search: '' },
  sort: { field: 'createdAt', direction: 'desc' },
  modal: { type: null, taskId: null },
  sidebarOpen: true,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setFilters(state, action: PayloadAction<Partial<TaskFilters>>) {
      state.filters = { ...state.filters, ...action.payload };
    },
    resetFilters(state) { state.filters = initialState.filters; },
    setSort(state, action: PayloadAction<TaskSort>) { state.sort = action.payload; },
    openModal(state, action: PayloadAction<{ type: 'create' | 'edit' | 'delete'; taskId?: string }>) {
      state.modal = { type: action.payload.type, taskId: action.payload.taskId ?? null };
    },
    closeModal(state) { state.modal = { type: null, taskId: null }; },
    toggleSidebar(state) { state.sidebarOpen = !state.sidebarOpen; },
  },
});

export const { setFilters, resetFilters, setSort, openModal, closeModal, toggleSidebar } = uiSlice.actions;
export default uiSlice.reducer;
