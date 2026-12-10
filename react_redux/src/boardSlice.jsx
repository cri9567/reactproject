//title, content 저장
//title, content -> reset
//title, content -> update 

import { createSlice } from '@reduxjs/toolkit'
const boardSlice = createSlice(
    {
        name:"board",
        initialState:{title:'react 프로젝트 만들기',
                content:'컴포넌트 만들기부터 시작해...'
        },
        reducers:{
            reset : (state) =>{
                state.title = ''; state.content= '';
            },
            update : (state, action) =>{
                state.title = action.payload.title; 
                state.content= action.payload.content;
            }
        }
    }
)
export const {reset, update} = boardSlice.actions;
export default boardSlice.reducer;
