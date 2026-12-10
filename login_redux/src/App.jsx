import { Routes, Route, Navigate } from 'react-router-dom';

import Login from './pages/Login';
import Main from './pages/Main';

import { useSelector } from 'react-redux';

function App() {

    const user = useSelector(state => state.auth.user);
    const isLogin = !!user;
    return (
        <Routes>

            <Route
                path="/"
                element={
                    <Navigate
                        to={isLogin ? '/main' : '/login'}
                        replace
                    />
                }
            />

            {/* 로그인 페이지 */}
            <Route
                path="/login"
                element={
                    isLogin
                        ? <Navigate to="/main" replace />
                        : <Login />
                }
            />

            {/* 로그인 사용자만 접근 가능 */}
            <Route
                path="/main"
                element={
                    isLogin
                        ? <Main />
                        : <Navigate to="/login" replace />
                }
            />

            <Route
                path="*"
                element={<h2>페이지를 찾을 수 없습니다.</h2>}
            />

        </Routes>
    );
}

export default App;