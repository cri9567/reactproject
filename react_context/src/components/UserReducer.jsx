import { useReducer, useState } from "react";
// 상태값이 하나가 아니라 복합 데이터일 경우 reducer를 쓰는게 편함
const initalState = { name: '홍스캇', age: 10, job: '학생' }
//리듀서 함수 선언
// 'CHANGE_NAME' :이름 변경
// 'CHANGE_AGE' : 나이 변경
// 'CHANGE_JOB' :직업 변경
function reducer(state, action) {
    switch (action.type) {
        case 'CHANGE_NAME':
            return { ...state, name: action.payload };
        case 'CHANGE_AGE':
            return { ...state, age: action.payload };
        case 'CHANGE_JOB':
            return { ...state, job: action.payload };
        default:
            return state;
    }
}

function UserReducer() {
    //input에 입력한 값 저장하는 state 선언 (input에 입력한 임시 정보)
    const [name, setName] = useState('');
    const [age, setAge] = useState('');
    const [job, setJob] = useState('');
    //리듀서 등록 - 상태를 저장하는 변수 : user (실제 회원 정보)
    const [user, dispatch] = useReducer(reducer, initalState);

    //버튼 클릭시 dispatch 호출 
    // dispatch({type:액션, payload:input에 입력한 값})

    return (<div>
        <h2>회원 정보</h2>
        <p>이름 : {user.name} </p>
        <p>나이 : {user.age} </p>
        <p>직업 : {user.job} </p>
        <hr />
        <h3>이름 변경</h3>
        <input value={name} onChange= {(e)=>(setName(e.target.value))} placeholder="이름 입력" />
        <button onClick={()=>{dispatch({type:'CHANGE_NAME', payload:name}); setName('');}}>이름 변경</button>
        <h3>나이 변경</h3>
        <input value={age} onChange= {(e)=>(setAge(e.target.value))} placeholder="나이 입력" />
        <button onClick={()=>{dispatch({type:'CHANGE_AGE', payload:Number(age)}); setAge('');}}>나이 변경</button>
        <h3>직업 변경</h3>
        <input value={job} onChange= {(e)=>(setJob(e.target.value))} placeholder="직업 입력" />
        <button onClick={()=>{dispatch({type:'CHANGE_JOB', payload:job}); setJob('');}}>직업 변경</button>
    </div>)
}
export default UserReducer;
