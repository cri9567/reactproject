import { useState } from "react";

const BatchTest = () => {
    const [c, setC] = useState(0);
    const [count, setCount] = useState(0);
    const [count2, setCount2] = useState(0);
    console.log("렌더링 발생");

    const handleClick = () => {
        console.log("클릭 이벤트 시작");

        setCount(count + 1); // 0 + 1
        setCount(count + 1); // 0 + 1
        setCount(count + 1); // 0 + 1 
        //React state 업데이트는 렌더링 시점에 적용
        //같은 렌더링 안에서 동일한 값을 기준으로 여러 번 업데이트하면 하나로 처리
        setCount2(count + 1);
        console.log(count);

        console.log("클릭 이벤트 끝");
    };//이벤트가 끝나야 렌더링
      //이벤트 → state 변경 모으기 → 렌더링

      //함수형 업데이트 : 업데이트가 순서대로 누적
    const handleClick2 = () => {
        setC(c => c + 1);
        setC(c => c + 1);
        setC(c => c + 1);
    };

    return (
        <div style={{ padding: "20px" }}>
            <h1>count : {c}</h1>
            <h1>count2 : {count2}</h1>

            <button onClick={handleClick2}>
               count +3 증가 시도
            </button>
        </div>
    );
}
export default BatchTest;

