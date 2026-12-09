import { Link } from "react-router-dom";

const Header = () => {
    return (
        <header>
            <h3>회원관리 시스템</h3>
            <nav>
                <Link to='/'>메인</Link> {" | "}
                <Link to='/members'>회원 목록</Link>
            </nav>

        </header>
    );

}

export default Header;