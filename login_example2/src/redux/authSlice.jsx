import { createSlice } from '@reduxjs/toolkit';

const savedUser = localStorage.getItem('user');

const initialState = {
    user: savedUser ? JSON.parse(savedUser) : null
};

const authSlice = createSlice({
    name: 'auth',
    initialState: initialState,
    reducers: {
        login: (state, action) => {
            state.user = action.payload;
        },

        logout: (state) => {
            state.user = null;
        }

    }
});

export const { login, logout} = authSlice.actions;

export default authSlice.reducer;
