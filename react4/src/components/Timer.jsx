import { useEffect, useState } from "react";

const Timer = () =>{
    
    const [seconds, setSeconds] = useState(0);
    let interval = ""; // 인터벌 id 값 저장
    // 타이머 시작, 정리
    useEffect(()=>{
        // 마운트 시 할 일
        console.log('타이머 시작')
        interval = setInterval(()=>{setSeconds((prev)=>{ return prev+1;})}, 1000);
        // 언마운트 시점에 할 일
        return ()=>{
            clearInterval(interval);
            console.log('타이머 정리 - 언마운트')
        }
    }, []);

    // seconds 변경시다마다 로그 찍기
    useEffect(()=>{ console.log(`현재 초: ${seconds}`)},[seconds]); 
    return (<div>
        <h2>타이머 : {seconds}초 </h2>
    </div>)

}

export default Timer;