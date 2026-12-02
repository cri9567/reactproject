const Login = ()=>{
    const user = {name:'김솔데', isLogin: true}
    // if문 쓰고 싶다면
    if(user.isLogin){
        return <div>로그아웃</div>
    }else{
        return <div>로그인</div>
    }


}

export default Login;