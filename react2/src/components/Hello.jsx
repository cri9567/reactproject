// 컴포넌트 함수에 매개변수 props 선언
// :컴포넌트 태그의 속성을 전부 가져온다.

const Hello = (props)=>{
    return(
        <div>{props.name}({props.age}세)님 안녕하세요</div>
    );
}

export default Hello