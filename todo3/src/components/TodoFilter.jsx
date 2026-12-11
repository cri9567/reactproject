
import { useState } from 'react';
import { useSelector } from 'react-redux';
import TodoItem from './TodoItem';

function TodoFilter() {

    // Redux에 저장된 Todo 목록
    const todos = useSelector(state => state.todo.todos);

    // 선택한 우선순위
    const [priority, setPriority] = useState('all');

    // 우선순위별 필터링
    const filteredTodos = todos.filter(todo => {
        if (priority === 'all') {
            return true;
        }

        return todo.priority === Number(priority);
    });

    return (
        <div>
            <h2>우선순위별 검색</h2>

            <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
            >
                <option value="all">전체</option>
                <option value="1">높음</option>
                <option value="2">중간</option>
                <option value="3">낮음</option>
            </select>

            <div>
                {filteredTodos.length > 0 ? (
                    filteredTodos.map(todo => (
                        <TodoItem
                            key={todo.id}
                            {...todo}
                        />
                    ))
                ) : (
                    <p>해당 우선순위의 Todo가 없습니다.</p>
                )}
            </div>
        </div>
    );
}

export default TodoFilter;
