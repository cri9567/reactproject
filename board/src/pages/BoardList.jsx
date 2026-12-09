import { Link } from "react-router-dom";
import posts from "../data/posts";

const BoardList = () => {
    return (
        <div>
            <h2>게시글 목록</h2>

            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>번호</th>
                        <th>제목</th>
                        <th>작성자</th>
                        <th>조회수</th>
                    </tr>
                </thead>

                <tbody>
                    {posts.map((post) => (
                        <tr key={post.id}>
                            <td>{post.id}</td>
                            <td>
                                <Link to={`/board/detail/${post.id}`}>
                                    {post.title}
                                </Link>
                            </td>
                            <td>{post.writer}</td>
                            <td>{post.views}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <br />

            <Link to="/board/write">
                <button>글쓰기</button>
            </Link>
        </div>
    );
}

export default BoardList;