import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {

    // 로그인 사용자 정보
    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem('user');

        return savedUser ? JSON.parse(savedUser) : null;
    });

    // 로그인
    const login = (id, pwd) => {

        // 실습용 임시 계정
        if (id === 'admin' && pwd === '1234') {

            const userInfo = {
                id: id,
                name: '관리자'
            };

            setUser(userInfo);

            localStorage.setItem(
                'user',
                JSON.stringify(userInfo)
            );

            return true;
        }

        return false;
    };

    // 로그아웃
    const logout = () => {
        setUser(null);
        localStorage.removeItem('user');
    };

    return (
        <AuthContext.Provider value={{
            user,
            login,
            logout,
            isLogin: !!user
        }}>
            {children}
        </AuthContext.Provider>
    );
}

// Context 사용을 위한 커스텀 Hook
export function useAuth() {
    return useContext(AuthContext);
}

