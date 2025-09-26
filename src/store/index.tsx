// store/index.js - Redux Store配置
import { configureStore } from '@reduxjs/toolkit';
import { combineReducers } from 'redux';
import { persistStore, persistReducer } from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';
import autoMergeLevel2 from 'redux-persist/lib/stateReconciler/autoMergeLevel2';

// 导入您的slice reducers
// import counterReducer from './slices/counterSlice';
import userReducer from './slices/userSlice';
import settingsReducer from './slices/settingsSlice';

// 根reducer
const rootReducer:any = combineReducers({
    // counter: counterReducer,
    user: userReducer,
    settings: settingsReducer,
});

// Persist配置
const persistConfig = {
    key: 'root',
    storage: AsyncStorage, // React Native使用AsyncStorage
    stateReconciler: autoMergeLevel2,
    // 可以选择要持久化的reducer
    whitelist: ['user', 'settings'], // 只持久化user和settings
    // 或者选择不持久化的reducer
    // blacklist: ['counter'], // counter不持久化
};

// 创建持久化的reducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

// 创建store
export const store = configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
            },
        }),
    devTools: process.env.NODE_ENV !== 'production',
});

// 创建持久化存储
export const persistentStorage = persistStore(store);