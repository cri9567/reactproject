import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

function Header() {

    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <header className="header">

            <h2>My React App</h2>

            <div>
                <span>{user.name}님 환영합니다.</span>

                <button onClick={handleLogout}>
                    로그아웃
                </button>
            </div>

        </header>
    );
}

export default Header;
