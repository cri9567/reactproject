import { createContext, useContext } from "react"
import { ThemeContext } from "../context/ThemaContext"
//1. 컨텍스트 만들기
const MemberContext = createContext();
//2. 부모 컴포넌트 (값 제공 - provider)
export const Parent = ()=>{
    const member = {name:'scott', role:'admin'}
    return (<>
        <MemberContext.Provider value={member}>
            <Home1 />
        </MemberContext.Provider>
    </>)
}
//3.자식 컴포넌트 (값 사용)
const Home1 = ()=>{
    const {theme, themeToggle} = useContext(ThemeContext);
    const member = useContext(MemberContext);
    return <div style={{backgroundColor: theme === 'light'?'#fff':'#333' , 
        color: theme ==='light'?'#000':'#fff'
    }}>
        테마 : {theme} <button onClick={themeToggle}> 테마 전환 </button><br/>
        안녕하세요 {member.name} {member.role}님

    </div>
}
export default Home1;
