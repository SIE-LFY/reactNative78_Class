// store/slices/counterSlice.js - 示例slice
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    value: 0,
};

export const counterSlice = createSlice({
    name: 'counter',
    initialState,
    reducers: {
        increment: (state) => {
            state.value += 1;
        },
        decrement: (state) => {
            state.value -= 1;
        },
        incrementByAmount: (state, action) => {
            state.value += action.payload;
        },
        reset: (state) => {
            state.value = 0;
        },
    },
});

// Action creators
export const { increment, decrement, incrementByAmount, reset } = counterSlice.actions;

// Reducer
export default counterSlice.reducer;