const Button = ({text, color='blue'})=>{
    // 클릭 이벤트 처리 함수
    // 이벤트 객체 받아오는 방법
    const onClickButton1 = (event)=>{
        alert(text);
        console.log(event.type)
    }
    // 이벤트 객체 1개만 받거나 매개변수가 없는 경우
    return (
        <button onClick={onClickButton1} style={{color:color}}>{text}</button>
    );
}
// 자식 컴포넌트 받아오기 - {children}
export const Button2 = ({color, children}) => {
    // 매개변수가 있는 이벤트 처리 함수
    const onClickButton2 = (c)=>{ alert(c)}

    return (<button 
        onClick={() =>{onClickButton2(color)} }
        style={{color:color}}>{children}</button>);
}
export default Button;