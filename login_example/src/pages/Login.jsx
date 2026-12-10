import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Login() {

    const [id, setId] = useState('');
    const [pwd, setPwd] = useState('');
    const [error, setError] = useState('');

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();

        const result = login(id, pwd);

        if (result) {
            navigate('/main');
        } else {
            setError('아이디 또는 비밀번호가 틀렸습니다.');
        }
    };

    return (
        <div className="login-container">

            <h2>로그인</h2>

            <form onSubmit={handleSubmit}>

                <div>
                    <label>아이디</label>
                    <input
                        type="text"
                        value={id}
                        onChange={(e) => setId(e.target.value)}
                    />
                </div>

                <div>
                    <label>비밀번호</label>
                    <input
                        type="password"
                        value={pwd}
                        onChange={(e) => setPwd(e.target.value)}
                    />
                </div>

                <button type="submit">로그인</button>

                {error && <p className="error">{error}</p>}

            </form>

            <p className="hint">테스트 계정: admin / 1234</p>

        </div>
    );
}

export default Login;
