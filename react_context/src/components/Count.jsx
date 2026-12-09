import { useReducer } from "react";
// 1.리듀서 함수 정의(액션에 따른 상태(state) 업데이트 로직)
function reducer(state, action) {
    switch (action.type) {
        case 'INCREMENT':
            return { count: state.count + 1 }; // 리턴값이 state에 저장
        case 'INCREASE by 10':
            return { count: state.count + 10 }; // state 값을 바꾸지 않고 새로운 값 반환
        case 'DECREMENT':
            return { count: state.count - 1 };
        case 'RESET':
            return { count: state.count = 0 };
        default:
            return state;
    }
}

const Count = () => {
    // 2. 리듀서 등록
    // useReducer(리듀서 함수,state 초기값)
    const [state, dispatch] = useReducer(reducer, { count: 0 })


    // 3. dispatch 호출 - 리듀서 함수 액션 전달
    return (<div>
        <p>카운트 : {state.count}</p>
        
        <button onClick={() => { dispatch({ type: 'INCREMENT' }) }}>증가</button>
        <button onClick={() => { dispatch({ type: 'INCREASE by 10' }) }}>10 증가</button>
        <button onClick={() => { dispatch({ type: 'DECREMENT' }) }}>감소</button>
        <button onClick={() => { dispatch({ type: 'RESET' }) }}>리셋</button>

    </div>)
}

export default Count;