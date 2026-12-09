import { useContext } from "react"
import { ThemeContext } from "../context/ThemaContext"

const Home2 = ()=>{
    const {theme, themeToggle} = useContext(ThemeContext);
    
    return <div style={{backgroundColor: theme === 'light'?'#fff':'#333' , 
        color: theme ==='light'?'#000':'#fff'
    }}>
        테마 : {theme} <button onClick={themeToggle}> 테마 전환 </button>

    </div>
}
export default Home2;