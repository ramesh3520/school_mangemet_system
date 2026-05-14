import { createSlice } from '@reduxjs/toolkit';
import { RootState } from '../store';
import { UserState } from '../../types';

const initialState: UserState = {
  user: localStorage.getItem('user')
    ? JSON.parse(localStorage.getItem('user') as string)
    : null,
};

export const authSlice = createSlice({
  name: 'userAuth',
  initialState,
  reducers: {
    addUser: (state, action) => {
      state.user = action.payload;
      localStorage.setItem('user', JSON.stringify(action.payload));
    },
    removeUser: state => {
      state.user = null;
      localStorage.removeItem('user');
    },
  },
});

export const { addUser, removeUser } = authSlice.actions;
export const authSelector = (state: RootState) => state.auth;
export default authSlice.reducer;
