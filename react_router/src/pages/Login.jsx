import { useNavigate } from "react-router-dom";

const Login = () => {

    const navigate = useNavigate();
    const login = () => {
        //로그인 처리( 서버 통신 )
        const result = true;
        if (result) {
            navigate('/')
        } else {
            navigate('/login')
        }
    }
    //navigate(-1);      //이전 페이지
    //navigate(1);       //다음 페이지

    return (<div>
        <button onClick={login}>로그인</button>
    </div>)

}
export default Login;