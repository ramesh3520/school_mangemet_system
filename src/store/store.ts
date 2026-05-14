import { configureStore } from '@reduxjs/toolkit';
import { env } from '../config/env';
import { rootApiSlice } from './services/rootApiSlice';
import { authSlice } from './slices/authSlice';

const store = configureStore({
  reducer: {
    auth: authSlice.reducer,
    [rootApiSlice.reducerPath]: rootApiSlice.reducer,
  },
  devTools: env.VITE_NODE_ENV !== 'production',
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware().concat(rootApiSlice.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
