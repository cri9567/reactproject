
import { useReducer, useEffect } from "react";
import TodoEditor from "./components/TodoEditor";
import TodoList from "./components/TodoList";

const STORAGE_KEY = "todo_data";

// 초기 데이터 가져오기
const initTodos = () => {
  try {
    const rawData = localStorage.getItem(STORAGE_KEY);

    return rawData ? JSON.parse(rawData) : [];
  } catch (error) {
    console.error("데이터 로딩 실패", error);
    return [];
  }
};

const reducer = (state, action) => {
  switch (action.type) {

    case "CREATE":
      return [...state, action.data];

    case "TOGGLE":
      return state.map((item) =>
        item.id === action.id
          ? { ...item, done: !item.done }
          : item
      );

    case "DELETE":
      return state.filter((item) => item.id !== action.id);

    default:
      return state;
  }
};

function App() {

  const [todos, dispatch] = useReducer(
    reducer,
    [],
    initTodos
  ); // useReducer()의 세 번째 매개변수-> 초기화 함수(initializer function) 
    //최초 초기화시 초기화 함수 호출

  // todos가 변경될 때마다 저장
  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(todos)
    );
  }, [todos]);

  const onCreate = (text, priority) => {
    dispatch({
      type: "CREATE",
      data: {
        id: Date.now(),
        text,
        priority,
        done: false,
        createdDate: new Date().toISOString(),
      },
    });
  };

  const onToggle = (id) => {
    dispatch({ type: "TOGGLE", id });
  };

  const onDelete = (id) => {
    dispatch({ type: "DELETE", id });
  };

  return (
    <div className="App">
      <h1>todo 리스트</h1>

      <TodoEditor onCreate={onCreate} />

      <TodoList
        todos={todos}
        onToggle={onToggle}
        onDelete={onDelete}
      />
    </div>
  );
}

export default App;
