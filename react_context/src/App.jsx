import './App.css'
import UserContext from './context/UserContext'
import Header from './components/Header'
import Profile from './components/Profile'
import { ThemeProvider } from './context/ThemaContext'
import Home1 from './components/Home1'
import Home2 from './components/Home2'
import { Parent } from './components/Home1' 
import { Sub1 } from './components/Sub1'
import Count from './components/Count'
import UserReducer from './components/UserReducer'
function App() {
  const user = {name:'kim', age:25}
  return (
    <>
      <UserReducer /> <hr/>
      <Count /> <hr/>
      <UserContext.Provider value={user}>
        {/* user값을 공유할 자식 컴포넌트 */}
        <Header />
        <Profile />
      </UserContext.Provider>
      <ThemeProvider>
        {/* <Home1 /> */}
        <Home2 />
        <Parent />
        <Sub1 />
      </ThemeProvider>
    </>
  )
}

export default App
