import {useContext, createContext} from 'react';

export const ToDoContext = createContext({
    todos:[
        {
            id:1,
            todo:'To do Msg',
            completed:false
        }
    ],
        addTodo :(todo)=>{

        }, 
        updateTodo:(id, todo)=>{},
        deleteTodo:(id)=>{}, 
        toggleCompleted:(id)=>{}
});

export const useTodo =()=>{
    return useContext(ToDoContext);
}

export const ToDoProvider = ToDoContext.Provider;