import './App.css';
import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addTodo, toggleTodo, deleteTodo, setTodos } from "./redux/todoSlice";
import TodoEditor from "./components/TodoEditor";
import TodoList from "./components/TodoList";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Search from "./pages/Search";
import Filter from "./pages/Filter";

const STORAGE_KEY = "todo_data";

// 초기 데이터 가져오기

function App() {
  const todos = useSelector((state) => state.todo);
  const dispatch = useDispatch();

  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const rawData = localStorage.getItem(STORAGE_KEY);

    if (rawData) {
      dispatch(setTodos(JSON.parse(rawData)));
    }

    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (!isLoaded) {
      return;
    }

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(todos)
    );
  }, [todos, isLoaded]);

  const onCreate = (text, priority) => {
    dispatch(addTodo({
      id: Date.now(),
      text,
      priority,
      done: false,
      createdDate: new Date().toISOString(),
    }));
  };

  const onToggle = (id) => {
    dispatch(toggleTodo(id));
  };

  const onDelete = (id) => {
    dispatch(deleteTodo(id));
  };

  return (
    <BrowserRouter>

      <nav>
        <Link to="/">홈</Link><br/><br/>
        <Link to="/search">검색</Link><br/><br/>
        <Link to="/filter">우선순위 필터</Link>
      </nav>

      <hr />

      <Routes>
        <Route path="/" element={
          <div className="App">
            <h1>todo 리스트</h1>

            <TodoEditor onCreate={onCreate} />

            <TodoList
              todos={todos}
              onToggle={onToggle}
              onDelete={onDelete}
            />
          </div>
        } />
        <Route path="/search" element={<Search />} />
        <Route path="/filter" element={<Filter />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
