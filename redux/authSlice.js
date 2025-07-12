import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: null,
  token: null,
  gold: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.gold = action.payload.gold;
    },
    logout: (state) => {
     
      state.user = null;
      state.token = null;
      state.gold = null;
    },
    loadFromStorage: (state, action) => {
      state.token = action.payload.token;
      state.gold = action.payload.gold;
      state.user = action.payload.user;
    },
  },
});

export const { setCredentials, logout, loadFromStorage } = authSlice.actions;
export default authSlice.reducer;