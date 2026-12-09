import { Link, Outlet } from "react-router-dom";

const BoardLayout = () => {
    return (
        <div>
            <header>
                <h1>React 게시판</h1>

                <nav>
                    <Link to="/board/list">게시글 목록</Link> {' | '}
                    <Link to="/board/write">글쓰기</Link>
                </nav>
            </header>

            <hr />

            <main>
                <Outlet />
            </main>

            <hr />

            <footer>
                <p>React 게시판 실습</p>
            </footer>
        </div>
    );


}

export default BoardLayout;