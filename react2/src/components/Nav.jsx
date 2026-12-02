// Nav 컴포넌트 함수 선언
// 전달받은 객체 내용 출력

const Nav = ({ text, color, a, b }) => {
    return (
        <nav>
            <ul>
                <li>{text}</li>
                <li>{color}</li>
                <li>{a}</li>
                <li>{b}</li>
            </ul>
        </nav>
    );
}

export default Nav;