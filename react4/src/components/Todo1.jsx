
import { useState, useRef } from "react";

const Todo1 = () => {
    // 할 일 목록을 저장하는 상태
    const [todolist, setTodoList] = useState([]);

    // 입력한 할 일을 저장하는 상태
    const [task, setTask] = useState("");

    // 입력창에 접근하기 위한 ref
    const inputRef = useRef(null);

    // 할 일 추가 함수
    const handleSubmit = () => {
        // 입력값이 비어 있으면 추가하지 않음
        if (task.trim() === "") {
            alert("할 일을 입력하세요.");
            return;
        }

        // 기존 목록에 새로운 할 일 추가
        setTodoList([...todolist, task]);

        // 입력창 비우기
        setTask("");

        // 입력창에 다시 포커스
        inputRef.current.focus();
    };

    // 할 일 삭제 함수
    const handleDelete = (index) => {
        // 선택한 할 일을 제외한 새로운 배열 생성
        const updated = todolist.filter((list, i) => i !== index);

        // 새로운 목록으로 상태 변경
        setTodoList(updated);
    };

    return (
        <div style={{ padding: "20px", color: "red" }}>
            <h1>To-Do List</h1>

            <input
                ref={inputRef}
                value={task}
                placeholder="Add a new task"
                onChange={(e) => setTask(e.target.value)}
            />

            <button onClick={handleSubmit}>
                Add
            </button>

            <ul>
                {todolist.map((list, index) => (
                    <li key={index}>
                        {list}
                        {" "}
                        <button onClick={() => handleDelete(index)}>
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Todo1;
