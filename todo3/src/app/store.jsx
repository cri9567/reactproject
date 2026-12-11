
import { configureStore } from '@reduxjs/toolkit';
import todoReducer from './todoSlice';

const STORAGE_KEY = 'todo_data';

// localStorage에서 초기 데이터 가져오기
//애플리케이션이 처음 실행될 때 한번 수행
const initTodos = () => {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : [];
    } catch (error) {
        console.error('Todo 데이터 로딩 실패', error);
        return [];
    }
};

//preloadedState :Redux Store가 처음 생성될 때 사용할 초기 상태를 지정하는 옵션
export const store = configureStore({
    reducer: {
        todo: todoReducer
    },
    preloadedState: {
        todo: {
            todos: initTodos()
        }
    }
});

//subscribe() : Redux Store의 상태가 변경될 때마다 등록한 함수를 실행
// 상태가 변경될 때마다 localStorage에 저장
store.subscribe(() => {
    const todos = store.getState().todo.todos;

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(todos)
    );
});
