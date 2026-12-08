import { useState, useRef } from "react";

// const 변수 = useRef(초기값);
// 값을 저장하거나 DOM요소에 직접 접근할때 사용
// 값이 변경되어도 리렌더링 하지 않음
// 다른 이유로 리렌더링이 되어도 저장한 값 유지
const Register = () =>{
    const refObj = useRef(0);
    const [renderCount, setRenderCount] = useState(0);

    let a = 10; // 일반 변수 - 렌더링되면 10으로 다시 초기화

    const increaseRef = () => {
        refObj.current++; // ref 변경
        a++;
        console.log(`refObj.current : ${refObj.current}`)
        console.log(`일반 변수 a : ${a}`)
    }
    // 강제 리렌더링 발생
    const forceRender = () => {setRenderCount((prev) => prev + 1)}
    // prev: 현재 상태값(변수를 직접 사용하지 X)
    return (
        <div>
            <p> useRef의 값 : {refObj.current}</p>
            <button onClick={increaseRef}>Ref값 증가</button>
            <button onClick={forceRender}>강제 리렌더링</button>
        </div>
    );
}

export default Register;