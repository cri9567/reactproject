import { useState } from 'react';
import { useSelector } from 'react-redux';
import TodoItem from './TodoItem';

const TodoSearch = () => {

    const [keyword, setKeyword] = useState('');

    // Redux Store에서 Todo 목록 조회
    const todos = useSelector(
        state => state.todo.todos
    );

    // 검색어가 포함된 Todo 검색
    const searchTodos = todos.filter(item =>
        item.text.toLowerCase().includes(keyword.trim().toLowerCase())
    );

    return (
        <div>
            <h2>Todo 검색</h2>

            <input
                type="text"
                placeholder="검색할 내용을 입력하세요."
                value={keyword}
                onChange={e => setKeyword(e.target.value)}
            />

            <p>검색 결과: {searchTodos.length}건</p>

            <div>
                {searchTodos.length > 0 ? (
                    searchTodos.map(item => (
                        <TodoItem
                            key={item.id}
                            {...item}
                        />
                    ))
                ) : (
                    <p>검색 결과가 없습니다.</p>
                )}
            </div>
        </div>
    );
};

export default TodoSearch; 
