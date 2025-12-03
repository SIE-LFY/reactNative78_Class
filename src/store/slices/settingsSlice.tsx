// store/slices/settingsSlice.js - 设置slice示例
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    theme: 'light',
    language: 'zh-CN',
    notifications: true,
};

export const settingsSlice = createSlice({
    name: 'settings',
    initialState,
    reducers: {
        setTheme: (state, action) => {
            state.theme = action.payload;
        },
        setLanguage: (state, action) => {
            state.language = action.payload;
        },
        toggleNotifications: (state) => {
            state.notifications = !state.notifications;
        },
    },
});

// Action creators
export const { setTheme, setLanguage, toggleNotifications } = settingsSlice.actions;

// Reducer
export default settingsSlice.reducer;