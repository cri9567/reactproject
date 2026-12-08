import { useState, useEffect } from "react";

const EffectTest  = ()=>{
    const [count, setCount] = useState(0);
    const [count2, setCount2] = useState(0);    
    // 렌더링과 effect - update는 다르다!!
    // count가 바뀌면 log출력
    useEffect( ()=>{console.log('userEffect 실행' + count +' '+ count2);}, [count]); 
    
    console.log('컴포넌트 랜더링')

    return ( <div>
        <h3>count : {count} </h3>
        <h3>count2 : {count2} </h3>
        <button onClick={()=>{setCount((prev)=>{return prev + 1})}}>count 증가</button>
        <button onClick={()=>{setCount2((prev)=>{return prev + 1})}}>count2 증가</button>

    </div>);
}
export default EffectTest;
