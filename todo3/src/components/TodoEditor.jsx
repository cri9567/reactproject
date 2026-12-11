import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTodo } from '../app/todoSlice'; 

const TodoEditor = () => {

    const dispatch = useDispatch();

    const [text, setText] = useState('');
    const [priority, setPriority] = useState('2');

    const handleSubmit = (e) => {
        e.preventDefault();

        const trimmedText = text.trim();

        if (!trimmedText) {
            alert('할 일을 입력하세요.');
            return;
        }

        // Redux Action 실행
        dispatch(addTodo({
            id: Date.now(),
            text: trimmedText,
            priority: Number(priority),
            done: false,
            createdDate: new Date().toISOString()
        }));

        setText('');
        setPriority('2');
    };

    return (
        <form onSubmit={handleSubmit}>

            <input
                placeholder="할 일 입력"
                value={text}
                onChange={(e) => setText(e.target.value)}
            />

            <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
            >
                <option value="1">🔴 높음</option>
                <option value="2">🟡 중간</option>
                <option value="3">🟢 낮음</option>
            </select>

            <button type="submit">추가</button>

        </form>
    );
};

export default TodoEditor;
