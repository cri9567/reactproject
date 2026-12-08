//부모 state값 자식 컴포넌트에서 변경
const Child1 = ({count, setCount}) =>{
 
 return (<div>
        <h2> first Child : {count} </h2>
        <button onClick={()=> setCount( prev => prev + 1 )}>증가</button>
    </div>)
}
export default Child1;