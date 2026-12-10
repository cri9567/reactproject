// slice : 하나의 상태 영역에 대한 상태값과 상태 변경 로직을 묶어둔 단위
// 만들어내는 결과 : action함수, reducer가 자동으로 만들어짐
// 회원 정보를 담고 관리하는 리듀서

import { createSlice } from '@reduxjs/toolkit'

const userSlice = createSlice(
    {
        name: 'user',
        initialState: { name: '홍스캇', age: 10 },
        reducers: {
            reset: (state) => {
                state.name = ''; state.age = '';
            },
            setUser: (state, action) => {
                state.name = action.payload.name;
                state.age = action.payload.age;
            }
        }
    }

);
export const { reset, setUser } = userSlice.actions;
export default userSlice.reducer;