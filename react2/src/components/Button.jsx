const Button = ({text, color='blue'})=>{
    // 클릭 이벤트 처리 함수
    const onClickButton1 = ()=>{
        alert(text);
    }
    
    return (
        <button onClick={onClickButton1} style={{color:color}}>{text}</button>
    );
}
// 자식 컴포넌트 받아오기 - {children}
export const Button2 = ({color, children}) => {
    return (<button style={{color:color}}>{children}</button>);
}
export default Button;