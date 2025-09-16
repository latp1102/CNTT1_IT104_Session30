import React from 'react'

export default function TodoButton() {
  return (
    <div style={{ display: "flex", gap: "10px", marginBottom: "15px", justifyContent: "center"}}>
      <button style={{backgroundColor: "blue", color: "white", borderRadius: "8px"}}>Tất cả</button>
      <button style={{backgroundColor: "blue", color: "white", borderRadius: "8px"}}>Hoàn thành</button>
      <button style={{backgroundColor: "blue", color: "white", borderRadius: "8px"}}>Đang thực hiện</button>
    </div>
    
  )
}
