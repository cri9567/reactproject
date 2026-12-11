import { Link, Routes, Route } from 'react-router-dom';
import TodoEditor from './components/TodoEditor';
import TodoList from './components/TodoList';
import TodoSearch from './components/TodoSearch';
import TodoFilter from './components/TodoFilter';

function App() {

  return (
    <div className="App">

      <h1>Todo 리스트</h1>

      <nav>
        <Link to="/">목록</Link> |
        <Link to="/search">검색</Link> |
        <Link to="/filter">우선순위별</Link>
      </nav>

      <Routes>
        <Route
          path="/"
          element={
            <>
              <TodoEditor />
              <TodoList />
            </>
          }
        />

        <Route path="/search" element={<TodoSearch />} />
        <Route path="/filter" element={<TodoFilter />} />

      </Routes>

    </div>
  );
}

export default App;
