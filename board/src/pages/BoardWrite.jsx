import { useNavigate } from "react-router-dom";

const BoardWrite = () => {
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();

        alert('글쓰기 완료!');

        navigate("/board/list");
    }

    return (
        <div>
            <h2>글쓰기</h2>

            <form onSubmit={handleSubmit}>
                <p>
                    제목 :
                    <input type='text' name='title' required />
                </p>

                <p>
                    작성자 :
                    <input type='text' name='writer' required />
                </p>

                <p>
                    내용 :
                    <textarea name='content' required />
                </p>

                <button type='submit'>등록</button>

            </form>
        </div>
    )
}

export default BoardWrite;