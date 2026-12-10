
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import { logout } from '../redux/authSlice';

function Header() {

    const user = useSelector((state) => state.auth.user);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogout = () => {
        dispatch(logout());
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
