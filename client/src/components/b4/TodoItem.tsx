import React from "react";
import type { Todos } from "../b4/ListTodo";

interface TaskItemProps {
  todo: Todos;
  onToggle: (todo: Todos) => void;
  onDelete: (id: number) => void;
  onEdit: (todo: Todos) => void;
}

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: TaskItemProps) {
  return (
    <>
    <li className="flex justify-between items-center p-2">
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo)}
        />
        <span className={todo.completed ? "line-through text-gray-500" : ""}>
          {todo.title}
        </span>
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => onEdit(todo)}
          className="bg-yellow-500 text-white px-2 py-1 rounded"
        >
          Sửa
        </button>
        <button
          onClick={() => onDelete(todo.id)}
          className="bg-red-500 text-white px-2 py-1 rounded"
        >
          Xóa
        </button>
      </div>
    </li>
    </>
    
  );
}
