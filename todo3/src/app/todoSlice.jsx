import { createSlice } from '@reduxjs/toolkit';

// 초기 상태
const initialState = {
    todos: []
};

const todoSlice = createSlice({
    name: 'todo',

    initialState,

    reducers: {

        // Todo 추가
        addTodo: (state, action) => {
            state.todos.push(action.payload);
        },

        // 완료 / 미완료 변경
        toggleTodo: (state, action) => {
            const todo = state.todos.find(
                item => item.id === action.payload
            );

            if (todo) {
                todo.done = !todo.done;
            }
        },

        // Todo 삭제
        deleteTodo: (state, action) => {
            state.todos = state.todos.filter(
                item => item.id !== action.payload
            );
        }
    }
});

export const {
    addTodo,
    toggleTodo,
    deleteTodo
} = todoSlice.actions;

export default todoSlice.reducer;
