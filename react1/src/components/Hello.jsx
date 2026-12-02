// 컴포넌트 : 화면을 구성하는 독립적인 UI 단위
// 화면을 여러 컴포넌트로 나누어 작성한다.

// Hello 컴포넌트
const Hello = ()=>{
    return (<div><h1>HELLO</h1></div>)
}
// Main 컴포넌틑 함수 선언
// <main><h1>MAIN</h1> </main>
// export

//Main 컴포넌트 함수 선언
const Main = ()=>{
    const num = 10;
    const name = 'kim';
    const arr = ['apple', 'banana', 'grape'];
    return(
        <main><h1>MAIN</h1>
        <div>
        <div>{num}</div><br/>
        <div>{num + 10}</div><br/>
        <p> {num % 2 === 0 ? '짝수':'홀수'}</p>
        {arr.map((fruit, index)=>{
          return <div key={index}>{fruit}</div>
        })}
        </div>
        </main>
    );
}

export {Main, Hello};
