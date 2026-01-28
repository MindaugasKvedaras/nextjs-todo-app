"use client";

import { useState, useEffect } from 'react';
import { Plus, Trash2, Check, X } from 'lucide-react';

// Tipas, aprašantis vieną užduotį
interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

export default function HomePage() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState('');

  // Duomenų įkėlimas iš localStorage, kai komponentas užsikrauna
  useEffect(() => {
    const storedTodos = localStorage.getItem('todos');
    if (storedTodos) {
      setTodos(JSON.parse(storedTodos));
    }
  }, []);

  // Duomenų išsaugojimas į localStorage, kai `todos` sąrašas pasikeičia
  useEffect(() => {
    if (todos.length > 0) {
      localStorage.setItem('todos', JSON.stringify(todos));
    } else {
      localStorage.removeItem('todos');
    }
  }, [todos]);

  const handleAddTodo = () => {
    if (input.trim() === '') return;
    const newTodo: Todo = {
      id: Date.now(),
      text: input.trim(),
      completed: false,
    };
    setTodos([...todos, newTodo]);
    setInput('');
  };

  const handleToggleComplete = (id: number) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleDeleteTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleAddTodo();
    }
  };
  
  const completedCount = todos.filter(t => t.completed).length;

  return (
    <main className="flex min-h-screen flex-col items-center p-8 sm:p-12 md:p-24 bg-gray-900 text-white">
      <div className="w-full max-w-2xl">
        <h1 className="text-4xl sm:text-5xl font-bold mb-6 sm:mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
          To-Do List
        </h1>
        
        <div className="flex gap-2 mb-6">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Enter a new task..."
            className="flex-grow bg-gray-800 border-2 border-gray-700 rounded-lg p-3 focus:outline-none focus:border-blue-500 transition-colors"
          />
          <button
            onClick={handleAddTodo}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold p-3 rounded-lg flex items-center justify-center transition-colors"
            aria-label="Add task"
          >
            <Plus size={24} />
          </button>
        </div>

        <div className="bg-gray-800 rounded-lg p-4 shadow-lg">
          {todos.length > 0 ? (
            <ul>
              {todos.map(todo => (
                <li
                  key={todo.id}
                  className={`flex items-center justify-between p-3 border-b border-gray-700 last:border-b-0 transition-all ${
                    todo.completed ? 'opacity-50' : ''
                  }`}
                >
                  <span 
                    className={`flex-grow cursor-pointer ${todo.completed ? 'line-through text-gray-500' : ''}`}
                    onClick={() => handleToggleComplete(todo.id)}
                  >
                    {todo.text}
                  </span>
                  <div className="flex items-center gap-2 ml-4">
                    <button
                      onClick={() => handleToggleComplete(todo.id)}
                      className="text-green-500 hover:text-green-400"
                      aria-label={todo.completed ? 'Mark as incomplete' : 'Mark as complete'}
                    >
                      {todo.completed ? <X size={20} /> : <Check size={20} />}
                    </button>
                    <button
                      onClick={() => handleDeleteTodo(todo.id)}
                      className="text-red-500 hover:text-red-400"
                      aria-label="Delete task"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500 text-center py-4">No tasks yet. Add one to get started!</p>
          )}
        </div>
        
        {todos.length > 0 && (
           <p className="text-sm text-gray-500 text-center mt-4">
             {completedCount} of {todos.length} completed
           </p>
        )}
      </div>
    </main>
  );
}
