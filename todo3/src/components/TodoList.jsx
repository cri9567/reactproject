import { useSelector } from 'react-redux';
import TodoItem from './TodoItem';

const TodoList = () => {

    // Redux Store에서 Todo 데이터 가져오기
    const todos = useSelector(
        state => state.todo.todos
    );

    // 우선순위 정렬
    const sortedTodos = [...todos].sort(
        (a, b) => a.priority - b.priority
    );

    return (
        <div>

            {sortedTodos.map(item => (
                <TodoItem
                    key={item.id}
                    {...item}
                />
            ))}

        </div>
    );
};

export default TodoList;
