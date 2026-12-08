import { useRef } from "react";

// DOM객체와 useRef 연결하기
// JavaScript -> document.querySelector() 로 태그에 접근
// react는 useRef로 태그에 접근한다.

const FocusInput = ()=>{

    const inputRef = useRef(null); // 태그랑 연결할 ref 생성

    const handlerClick = () =>{
        inputRef.current.focus();
    }

    // 2. 태그에 ref속성으로 연결
    return(<div>
        <input ref={inputRef} type="text" placeholder="여기 입력하세요" />
        <button onClick={handlerClick}>입력창에 포커스 주기</button>
    </div>);
}
export default FocusInput;