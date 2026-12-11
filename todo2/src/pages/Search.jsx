import { useState } from "react";
import { useSelector } from "react-redux";

function Search() {
    const todos = useSelector((state) => state.todo);
    const [searchText, setSearchText] = useState("");
    const result = todos.filter((item) => item.text.includes(searchText));
    return (<div>
        <h2>할 일 검색</h2>
        <input type="text" value={searchText} onChange={(e) => setSearchText

            (e.target.value)} placeholder="검색어를 입력하세요." />
        <ul>
            {result.map((item) => (
                <li key={item.id}>{item.text}</li>
            ))}
        </ul>


    </div>
    );
}

export default Search;