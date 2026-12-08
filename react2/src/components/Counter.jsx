// 버튼을 누를때마다 변수에 저장된 값이 1씩 증가 
// 값이 변할때마다 리렌더링해서 변경된 값이 화면에 출력

import { useState } from "react";

const Counter = ()=>{
    //let count = 0;
    // [state변수, setter] =useState(초기값);
    // setter : 전달받은 값으 state변수에 저장(값 변경) -> 리렌더링
    const [count, setCount] = useState(0);
    const [a, setA] = useState('a');
    console.log('부모 컴포넌트 count 랜더링')

    return (<div>
        <p>현재 숫자 : {count}</p>
        <button onClick={()=>{setCount(count + 1);}}>증가</button><br/><br/>
        <button onClick={()=>{setCount(count - 1);}}>감소</button>
        {/* 조건이 참일때만 출력 - {조건 && 출력내용}*/}
        {count < 0 && <span><br/>음수입니다.</span>}
        <Child />
    </div>);
}

function Child(){
    //랜더링 될때마다 함수 실행
    console.log('자식 컴포넌트 child 랜더링')
    return (<h3>자식 컴포넌트</h3>)
}
export default Counter;