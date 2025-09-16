import React from "react";   
import TodoItem from "./TodoItem";
import type { Todos } from "../b3/TodoApp";

interface TaskListProps {
  todo: Todos[];  
  onToggle: (task: Todos) => void;
  onDelete: (id: number) => void;
  onEdit: (task: Todos) => void;
}

export default function TodoList({ todo, onToggle, onDelete, onEdit }: TaskListProps) {
  if (todo.length === 0) {
    return <p className="text-center text-gray-500">Chưa có công việc nào</p>;
  }

  return (
    <ul>
      {todo.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}
