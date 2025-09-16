// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import TodoForm from "../b5/TodoForm";
// import TodoList from "../b3/TodoList";

// export interface Todos {
//   id: number;
//   title: string;
//   completed: boolean;
// }

// export default function ListTodoss() {
//   const [todos, setTodos] = useState<Todos[]>([]);
//   const [loading, setLoading] = useState(false);
//   const fetchTodos = async () => {
//     try {
//       const res = await axios.get<Todos[]>("http://localhost:8080/todos");
//       setTodos(res.data);
//     } catch (error) {
//       console.error("error", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchTodos();
//   }, []);

//   const addTodos = async (title: string) => {
//     if (!title.trim()) return;
//     setLoading(true);
//     await axios.post("http://localhost:8080/todos", { title, completed: false });
//     fetchTodos();
//   };

//   const toggleTodos = async (todo: Todos) => {
//     setLoading(true);
//     await axios.put(`http://localhost:8080/todos/${todo.id}`, { ...todo, completed: !todo.completed });
//     fetchTodos();
//   };

//   const deleteTodos = async (id: number) => {
//     const isConfirmDelete = confirm(`ban chắc chắn muốn xóa ${id} ko`);
//         if(isConfirmDelete){
//             try {
//                 const response = await axios.get(`http://localhost:8080/todos/${id}`);
//                 setTodos(response.data);
//                 setLoading(true);
//                 if(response.status === 200){
//                     alert("xóa thành công");
//                     setTodos(todos.filter(s => s.id !== id));
    
//                 }
//             } catch (error) {
//                 console.log(error);
//             }
//         }
//   };

//   const editTodos = async (todo: Todos) => {
//     const newTitle = prompt("Nhập tên công việc mới:", todo.title);
//     if (!newTitle) return;
//     await axios.put(`${"http://localhost:8080/todos"}/${todo.id}`, { ...todo, title: newTitle });
//     fetchTodos();
//   };

//   const clearCompleted = async () => {
//     const completedTodoss = todos.filter(t => t.completed);
//     await Promise.all(completedTodoss.map(t => axios.delete(`${"http://localhost:8080/todos"}/${t.id}`)));
//     fetchTodos();
//   };

//   const clearAll = async () => {
//     await Promise.all(todos.map(t => axios.delete(`${"http://localhost:8080/todos"}/${t.id}`)));
//     fetchTodos();
//   };

//   return (
//     <div className="w-[600px] mt-6 p-6 bg-white shadow-md rounded-lg">
//       <h1 className="text-2xl font-bold mb-4 text-center">Quản lý công việc</h1>
//       <TodoForm onAdd={addTodos} />
//       <TodoList todo={todos} onToggle={toggleTodos} onDelete={deleteTodos} onEdit={editTodos} />

//       <div className="flex gap-4 mt-4">
//         <button
//           onClick={clearCompleted}
//           className="bg-red-500 text-white px-4 py-2 rounded-md flex-1"
//         >
//           Xóa công việc hoàn thành
//         </button>
//         <button
//           onClick={clearAll}
//           className="bg-red-600 text-white px-4 py-2 rounded-md flex-1"
//         >
//           Xóa tất cả công việc
//         </button>
//       </div>
//     </div>
//   );
// }
import React, { useEffect, useState } from "react";
import axios from "axios";
import TodoForm from "../b5/TodoForm";
import TodoList from "../b3/TodoList";

export interface Todos {
  id: number;
  title: string;
  completed: boolean;
}

export default function ListTodoss() {
  const [todos, setTodos] = useState<Todos[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchTodos = async () => {
    try {
      setLoading(true); 
      const res = await axios.get<Todos[]>("http://localhost:8080/todos");
      setTodos(res.data);
    } catch (error) {
      console.error("error", error);
    } finally {
      setLoading(false); 
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodos = async (title: string) => {
    if (!title.trim()) return;
    setLoading(true);
    await axios.post("http://localhost:8080/todos", { title, completed: false });
    fetchTodos();
  };

  const toggleTodos = async (todo: Todos) => {
    setLoading(true);
    await axios.put(`http://localhost:8080/todos/${todo.id}`, {
      ...todo,
      completed: !todo.completed,
    });
    fetchTodos();
  };

  const deleteTodos = async (id: number) => {
    const isConfirmDelete = confirm(`Bạn chắc chắn muốn xóa công việc #${id}?`);
    if (isConfirmDelete) {
      try {
        setLoading(true);
        await axios.delete(`http://localhost:8080/todos/${id}`); // ✅ sửa lại thành delete
        alert("Xóa thành công");
        fetchTodos();
      } catch (error) {
        console.log(error);
      }
    }
  };

  const editTodos = async (todo: Todos) => {
    const newTitle = prompt("Nhập tên công việc mới:", todo.title);
    if (!newTitle) return;
    setLoading(true);
    await axios.put(`http://localhost:8080/todos/${todo.id}`, {
      ...todo,
      title: newTitle,
    });
    fetchTodos();
  };

  const clearCompleted = async () => {
    setLoading(true);
    const completedTodos = todos.filter((t) => t.completed);
    await Promise.all(
      completedTodos.map((t) =>
        axios.delete(`http://localhost:8080/todos/${t.id}`)
      )
    );
    fetchTodos();
  };

  const clearAll = async () => {
    setLoading(true);
    await Promise.all(
      todos.map((t) => axios.delete(`http://localhost:8080/todos/${t.id}`))
    );
    fetchTodos();
  };

  return (
    <div className="w-[600px] mt-6 p-6 bg-white shadow-md rounded-lg">
      <h1 className="text-2xl font-bold mb-4 text-center">Quản lý công việc</h1>
      <TodoForm onAdd={addTodos} />

      {loading ? (
        <div className="text-center py-6">
          <div className="animate-spin h-8 w-8 border-4 border-blue-500 border-t-transparent rounded-full mx-auto"></div>
          <p className="mt-2 text-gray-600">Đang tải dữ liệu...</p>
        </div>
      ) : (
        <TodoList
          todo={todos}
          onToggle={toggleTodos}
          onDelete={deleteTodos}
          onEdit={editTodos}
        />
      )}

      <div className="flex gap-4 mt-4">
        <button
          onClick={clearCompleted}
          className="bg-red-500 text-white px-4 py-2 rounded-md flex-1"
        >
          Xóa công việc hoàn thành
        </button>
        <button
          onClick={clearAll}
          className="bg-red-600 text-white px-4 py-2 rounded-md flex-1"
        >
          Xóa tất cả công việc
        </button>
      </div>
    </div>
  );
}
