import { useParams, useNavigate } from "react-router-dom";
import posts from "../data/posts";

const BoardDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const post = post.find((item) => item.id === Number(id));

    if (!post) {
        return (
            <div>
                <h2>게시글이 존재하지 않습니다.</h2>
                <button onClick={() => navigate("/board/list")}>
                    목록으로 돌아가기
                </button>
            </div>
        )
    };

    return (
        <div>
            <h2>게시글 상세보기</h2>

            <p>번호 : {post.id}</p>
            <p>제목 : {post.title}</p>
            <p>작성자 : {post.writer}</p>
            <p>조회수 : {post.views}</p>

            <button onClick={() => navigate("/board/list")}>
                목록으로 돌아가기
            </button>
        </div>
    );

}

export default BoardDetail;