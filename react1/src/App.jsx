import Footer from './components/Footer.jsx';
import {Main} from './components/Hello.jsx';
import {Hello} from './components/Hello.jsx';
import Profile from './components/profile.jsx'
import Login from './components/Login.jsx';

function App() {

  return (
    <>
      <Header />
      <Hello />
      <Login/>
      <div>안녕하세요</div>
      <Profile />
      <Main />
      <Footer />
    </>
  )
}
// Header 컴포넌트 함수 선언(태그로 사용)
function Header() {
  return (
    <header>
      <h1>HEADER</h1>
    </header>
  );
}

export default App
// App컴포넌트를 다른 문서에서 사용할 수 있도록 내보냄
// default : 기본 내보내기. 다른 문서에서 원하는 이름으로 가져다 사용