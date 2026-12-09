import { useNavigate, useParams } from "react-router-dom";

const MemberOne = ({ members })=>{

    const {id} = useParams();
    const navigate = useNavigate();
    //회원 ID로 회원 검색

    const m = members.find((m)=> m.id === Number(id))
    return (<main>
        <h2>회원 상세 정보</h2>
        <p>회원 번호: {m.id}</p><p>이름: {m.name}</p><p>나이: {m.age}</p>
        <button onClick={() => {navigate('/members')}} >목록으로 돌아가기</button>
        <button onClick={() => {navigate(-1)}} >이전 페이지</button>

    </main>)
}

export default MemberOne;