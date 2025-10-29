import { configureStore } from '@reduxjs/toolkit';
import userReducer from './slices/userSlice';
import constellationReducer from './slices/constellationSlice';
import fortuneReducer from './slices/fortuneSlice';
import占卜Reducer from './slices/divinationSlice';

export const store = configureStore({
  reducer: {
    user: userReducer,
    constellation: constellationReducer,
    fortune: fortuneReducer,
    divination:占卜Reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // 忽略特定action的序列化检查
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }),
});