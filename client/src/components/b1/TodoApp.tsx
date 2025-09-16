import React from 'react'
import TodoButton from './TodoButton'
import TodoForm from './TodoForm'
import TodoList from './TodoList'

export default function TodoApp() {
  return (
    <div style={{ maxWidth: "500px", margin: "20px auto" }}>
      <h2 style={{ textAlign: "center" }}>Quản lý công việc</h2>
      <TodoForm />
      <TodoButton />
      <TodoList />
      <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
        <button style={{ flex: 1, background: "red", color: "white" }}>
          Xóa công việc hoàn thành
        </button>
        <button style={{ flex: 1, background: "red", color: "white" }}>
          Xóa tất cả công việc
        </button>
      </div>
    </div>
  )
}
