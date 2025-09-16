import React, { useState } from "react";
import TodoForm from "../b1/TodoForm";
import TodoButton from "../b1/TodoButton";
import TodoList from "../b1/TodoList";

export interface Task {
  id: number;
  title: string;
  completed: boolean;
}

export default function TodoAp() {
  return (
    <div className=" w-[600px] shadow-md rounded-lg bg-white mt-10">
      <h1 className="text-center text-2xl font-bold mb-4">Quản lý công việc</h1>
      <TodoForm />
      <TodoButton />
      <TodoList/>
      <div className="flex gap-4 mt-4">
        <button
          className="bg-red-500 text-white px-4 py-2 rounded-md flex-1">
          Xóa công việc hoàn thành
        </button>
        <button
          className="bg-red-600 text-white px-4 py-2 rounded-md flex-1">
          Xóa tất cả công việc
        </button>
      </div>
    </div>
  );
}
