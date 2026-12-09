import { Link } from "react-router-dom"

const NotFound = () => {
    return (
        <div>
            <h2>404-페이지를 찾을 수 없습니다.</h2>

            <p>잘못된 주소이거나 존재하지 않는  페이지 입니다.</p>

            <Link to="/board/list">
                게시글 목록으로 돌아가기
            </Link>
        </div>
    );
}

export default NotFound;