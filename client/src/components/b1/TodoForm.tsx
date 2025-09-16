import React from 'react'

export default function TodoForm() {
  return (
    <form style={{ marginBottom: "15px" }}>
      <input
        type="text"
        placeholder="Nhập tên công việc"
        style={{ width: "100%", padding: "8px" }}
      />
      <button
        type="button"
        style={{
          width: "100%",
          marginTop: "10px",
          padding: "8px",
          background: "blue",
          color: "white",
          border: "none",
          borderRadius: "5px",
        }}
      >
        Thêm công việc
      </button>
    </form>
  )
}
