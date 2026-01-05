"use client";

import { useState } from "react";
import { Todo } from "@/types/todo";
import TodoInput from "./ToDoInput";
import TodoItem from "./ToDoItem";

export default function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([]);

  const addTodo = (title: string) => {
    setTodos([...todos, { id: Date.now(), title, completed: false }]);
  };

  const toggleTodo = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div className="bg-black p-28 rounded-2xl shadow-lg w-full max-w-md">
      <h1 className="text-2xl font-bold text-center mb-4">📝 My Todo List</h1>

      <TodoInput onAdd={addTodo} />

      <div className="mt-4 space-y-2">
        {todos.length === 0 && (
          <p className="text-center text-gray-400">
            Nothing to do. Life is peaceful.
          </p>
        )}

        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
          />
        ))}
      </div>
    </div>
  );
}
