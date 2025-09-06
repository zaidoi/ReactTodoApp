import { createContext,useContext } from "react";

export const todoContext = createContext({
    todos:{
        id:1,
        todo:"Work",
        toggleComplete:false
    },
    addTodo:(todo) => {},
    updateTodo:(todo,id) => {},
    deleteTodo:(id) => {},
    toggleCompleted:(id) => {},
})

export const useTodo = () =>{
    return useContext(todoContext)
}

export const TodoProvider = todoContext.Provider