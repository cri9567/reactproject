import { createSlice } from '@reduxjs/toolkit';

// localStorage에서 로그인 정보 가져오기
const savedUser = localStorage.getItem('user');

const initialState = {
    user: savedUser ? JSON.parse(savedUser) : null
};

const authSlice = createSlice({
    name: 'auth',
    initialState,

    reducers: {

        // 로그인
        login: (state, action) => {
            const { id, pwd } = action.payload;

                const userInfo = {
                    id: id,
                    name: '관리자'
                };

                state.user = userInfo;

                localStorage.setItem(
                    'user',
                    JSON.stringify(userInfo)
                );
            
        },

        // 로그아웃
        logout: (state) => {
            state.user = null;
            localStorage.removeItem('user');
        }
    }
});

// Action 생성 함수
export const { login, logout } = authSlice.actions;

// Reducer 내보내기
export default authSlice.reducer;
