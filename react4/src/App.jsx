import TodoList from './components/TodoList'
import './App.css'
import { useState } from 'react'
import Child1 from './components/Child1';
import Child2 from './components/Child2';
function App() {
  const [count, setCount] = useState(0);

  return (
    <>
     <TodoList /><hr/>
     <h1>parent : {count}</h1><hr/>
     <Child1 count={count} setCount={setCount}/><hr/>
     <Child2 count={count} />
    </>
  )
}

export default App
