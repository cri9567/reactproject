import { useState } from "react";
import { useSelector } from "react-redux";

function Filter() {
    const todos = useSelector((state) => state.todo);
    const [priority, setPriority] = useState("전체");
    const result = todos.filter((item) => {
        if (priority === "전체") {
            return true;
        }

        return item.priority === Number(priority);
    });

    return (
        <div>
            <h2>우선순위 필터</h2>
            <select value={priority} onChange={(e) => setPriority(e.target.value)}>
                <option value="전체">전체</option>
                <option value="1">높음</option>
                <option value="2">중간</option>
                <option value="3">낮음</option>
            </select>
            <ul>
                {result.map((item) => (
                    <li key={item.id}>
                        {item.text} ({item.priority})
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Filter;