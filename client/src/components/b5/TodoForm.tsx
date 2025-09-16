import React, { useState } from "react";

interface TodoFormProps {
  onAdd: (title: string) => void;
}

export default function TodoForm({ onAdd }: TodoFormProps) {
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if(!title.trim()){
       setError("Tên công việc ko hợp để trống");
       return;
    }
    onAdd(title);
    setTitle("");
    setError("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2 mb-4">
      <div className="flex flex-col gap-1">
      <input
        type="text"
        value={title}
        onChange={(e) => {
            setTitle(e.target.value);
            setError("");
        }}
        placeholder="Nhập công việc"
        className="flex-1 border rounded-md px-3 py-2"
      />
      {error && <p className="text-red-500 text-sm">{error}</p>}
        </div>
      <button
        type="submit"
        className="bg-blue-500 text-white px-4 py-2 rounded-md"
      >
        Thêm
      </button>
    </form>
  );
}
