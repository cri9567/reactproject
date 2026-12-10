import { createSlice } from '@reduxjs/toolkit'

const counterSlice = createSlice(
    {
        name: 'counter', // Slice이름
        initialState: { value: 0 }, // 초기 상태
        reducers : {
            increment: (state) => {state.value += 1; },
            decrement: (state) => {state.value -= 1; },
            incrementby: (state, action) => { state.value += action.payload; }
        } // 상태 변경 함수들 -> actions로 자동 생성됨
    }
)
export const {increment,decrement,incrementby} = counterSlice.actions;
export default counterSlice.reducer; // 스토어에 등록할 리듀서