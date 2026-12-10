import { configureStore } from "@reduxjs/toolkit";
import counterReducer from './counterSlice';
import userReducer from './userSlice';
import boardReducer from './boardSlice';
const store = configureStore({
    reducer:{
        counter: counterReducer,
        user: userReducer,
        board: boardReducer
    }

});

export default store;