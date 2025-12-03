// store/slices/userSlice.js - 用户slice示例
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    userInfo: null,
    isLoggedIn: false,
    loading: false,
    error: null,
};

export const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        setUser: (state, action) => {
            state.userInfo = action.payload;
            state.isLoggedIn = true;
            state.error = null;
        },
        clearUser: (state) => {
            state.userInfo = null;
            state.isLoggedIn = false;
            state.error = null;
        },
        setLoading: (state, action) => {
            state.loading = action.payload;
        },
        setError: (state, action) => {
            state.error = action.payload;
            state.loading = false;
        },
    },
});

// Action creators
export const { setUser, clearUser, setLoading, setError } = userSlice.actions;

// Reducer
export default userSlice.reducer;