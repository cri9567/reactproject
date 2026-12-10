import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { reset as userReset, setUser } from "../userSlice";
import { reset as boardReset, update } from '../boardSlice';

const Main = () => {
    const [name, setName] = useState('') // 훅 함수는 상단에
    const [age, setAge] = useState('')

    const user = useSelector(state => state.user);
    const board = useSelector(state => state.board);
    // Action 전달하는 dispatch 함수
    const dispatch = useDispatch();

    function changeUserInfo() {
        if (!name.trim() || age === '') {
            alert('이름과 나이를 입력하세요')
            return;
        }
        dispatch(setUser({ name: name, age: Number(age) }));
        setName('');
        setAge('');
    }

    return (<div>
        <h4>이름 : {user.name}</h4>
        <h4>나이 : {user.age}</h4>
        <h4>글 제목 : {board.title}</h4>
        <h4>내용 : {board.content}</h4>
        <button onClick={() => { dispatch(userReset())}}>회원정보 초기화 </button>
        <button onClick={() => { dispatch(boardReset())}}>작성글 초기화</button>
        <hr />
        <h4>회원 정보 변경</h4>
        <input value={name} onChange={(e) => (setName(e.target.value))} placeholder="이름 입력"></input>
        <input value={age} onChange={e => setAge(e.target.value)} placeholder="나이 입력"></input>
        <button onClick={changeUserInfo}>회원정보 변경 </button>
        <hr />
        <h4>게시판</h4>
        <input value={title} onChange={(e) => (setTitle(e.target.value))} placeholder="이름 입력"></input>
        <input value={content} onChange={e => setAge(e.target.value)} placeholder="나이 입력"></input>
        

    </div>)
}

export default Main;