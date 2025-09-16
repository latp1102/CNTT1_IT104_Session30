import React from 'react'
import TodoItem from './TodoItem'

export default function TodoList() {
  return (
    <div>
      <TodoItem title="Quét nhà" completed={false} />
      <TodoItem title="Giặt quần áo" completed={true} />
      <TodoItem title="Nấu cơm" completed={false} />
    </div>
  )
}
