import './App.css';
import Hello from './components/Hello';
import Button from './components/Button';
import { Button2 } from './components/Button';
import Nav from './components/Nav';

function App() {

  const navProps = {text:'메일', color:'green', a:1, b :2}
 

  return (
    <>
    <Hello name="kim" age="25"/>
    <Nav {...navProps}/> /* 객체를 컴포넌트의 props로 한번에 전달 */<br/>
    <Button text="메뉴1" color="red" />
    <Button text="메뉴2" />
    <Button2 color="green">
      <div>이건 children입니다.</div>
    </Button2>
    </>
  )
}

export default App
