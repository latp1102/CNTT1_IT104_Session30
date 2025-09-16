import React from 'react'

interface Props {
  title: string;
  completed: boolean;
}

export default function TodoItem({ title, completed }: Props) {
  return (
    <div style={{ display: "flex", alignItems: "center", marginBottom: "8px" }}>
      <input type="checkbox" checked={completed} readOnly />
      <span
        style={{
          flex: 1,
          marginLeft: "10px",
          textDecoration: completed ? "line-through" : "none",
        }}
      >
        {title}
      </span>
      <button style={{ marginLeft: "8px", color: "blue" }}>Sửa</button>
      <button style={{ marginLeft: "8px", color: "red" }}>Xóa</button>
    </div>
  )
}
