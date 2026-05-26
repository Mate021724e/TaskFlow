import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface AuthState { isAuthenticated: boolean; username: string; }

const initialState: AuthState = {
  isAuthenticated: localStorage.getItem('tf_auth') === 'true',
  username: localStorage.getItem('tf_user') || '',
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login(state, action: PayloadAction<string>) {
      state.isAuthenticated = true;
      state.username = action.payload;
      localStorage.setItem('tf_auth', 'true');
      localStorage.setItem('tf_user', action.payload);
    },
    logout(state) {
      state.isAuthenticated = false;
      state.username = '';
      localStorage.removeItem('tf_auth');
      localStorage.removeItem('tf_user');
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;
