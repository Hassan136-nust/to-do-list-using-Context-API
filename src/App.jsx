import { useState, useEffect } from 'react';
import './App.css';

import { ToDoProvider } from './contexts/ToDoContext';
import { ToDoForm } from './components';
import TodoItem from './components/toDoitem';

function App() {

  // ✅ FIX: load from localStorage on first render only
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  });

  // ➕ Add Todo
  const addTodo = (todo) => {
    setTodos((prev) => [
      { id: Date.now(), todo: todo.todo, completed: false },
      ...prev
    ]);
  };

  // ✏️ Update Todo
  const updateTodo = (id, todo) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...todo } : t))
    );
  };

  // ❌ Delete Todo
  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  // ✅ Toggle Completed
  const toggleCompleted = (id) => {
    setTodos((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  // 💾 Save to localStorage whenever todos change
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  return (
    <ToDoProvider
      value={{
        todos,
        addTodo,
        updateTodo,
        deleteTodo,
        toggleCompleted
      }}
    >
      <div className="bg-[#172842] min-h-screen py-8">
        <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">

          <h1 className="text-2xl font-bold text-center mb-8 mt-2">
            Manage Your Todos
          </h1>

          {/* FORM */}
          <div className="mb-4">
            <ToDoForm />
          </div>

          {/* LIST */}
          <div className="flex flex-wrap gap-y-3">
            {todos.map((todo) => (
              <div key={todo.id} className="w-full">
                <TodoItem todo={todo} />
              </div>
            ))}
          </div>

        </div>
      </div>
    </ToDoProvider>
  );
}

export default App;