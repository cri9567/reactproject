import { useSelector, useDispatch } from "react-redux";
import { increment, incrementby, decrement } from "../counterSlice";

const Counter = () => {
    // 스토어에서 상태값 가져오기
    // state : Redux Store 전체 상태
    // counter : store 에 등록한 이름
    // 
    const count = useSelector(state => state.counter.value);
    // Action 전달하는 dispatch 함수
    const dispatch = useDispatch();

    // 이벤트 - dispatch 함수 호출
    return(<div>
        <h2>카운터 : { count}</h2>
        <button onClick={() => {dispatch(increment())}}>증가1</button>
        <button onClick={() => {dispatch(decrement())}}>감소1</button>
        <button onClick={() => {dispatch(incrementby(10))}}>증가10</button>
    </div>)
};

export default Counter;