import { useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoItem from "./components/TodoItem";
import { TodoProvider, useTodo } from "./contexts/TodoContext";

function App() {
const [todos,setTodos] = useState([])

const addTodo = (todo) => {
setTodos((prev) => [...prev,{id:Date.now(),...todo}])
}

const deleteTodo = (id) => {
  setTodos((prev) => prev.filter((prevTodo) => prevTodo.id !== id))
}

const updateTodo = (id,todo) =>{
  setTodos((prev) => prev.map((prevTodo) => (
    prevTodo.id === id ? prevTodo.todo : todo : prevTodo
  )))
}

  return (
    <>
      <TodoProvider value={{addTodo,updateTodo,deleteTodo,toggleCompleted,todos}}></TodoProvider>
    </>
  );
}

export default App;
