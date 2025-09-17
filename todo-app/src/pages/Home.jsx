import { useEffect, useState } from "react";
import TodoCard from "../components/TodoCard";
import {
  fetchTodos,
  createTodo,
  updateTodo,
  deleteTodo,
} from "../services/todosApi";

export default function Home() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

const owner = (localStorage.getItem("email") || "").trim().toLowerCase() || null;


useEffect(() => {
  (async () => {
    try {
      setLoading(true);
      const data = await fetchTodos(owner);
      setTodos(data);
    } catch (e) {
      setErr(e.message);
    } finally {
      setLoading(false);
    }
  })();
}, [owner]); 


  const addTodo = async (e) => {
    e.preventDefault();
    const text = task.trim();
    if (!text) return;
    try {
      // optimistic: show immediately
      const optimistic = { _id: `tmp-${Date.now()}`, text, done: false };
      setTodos((t) => [optimistic, ...t]);
      setTask("");

      const created = await createTodo(text, owner);
      // swap temp with real
      setTodos((t) => t.map((x) => (x._id === optimistic._id ? created : x)));
    } catch (e) {
      setErr(e.message);
      // rollback optimistic add
      setTodos((t) => t.filter((x) => !String(x._id).startsWith("tmp-")));
    }
  };

  const toggleTodo = async (id) => {
    const current = todos.find((t) => t._id === id);
    if (!current) return;
    const nextDone = !current.done;

    // optimistic toggle
    setTodos((t) =>
      t.map((x) => (x._id === id ? { ...x, done: nextDone } : x))
    );

    try {
      await updateTodo(id, { done: nextDone });
    } catch (e) {
      setErr(e.message);
      // rollback
      setTodos((t) =>
        t.map((x) => (x._id === id ? { ...x, done: !nextDone } : x))
      );
    }
  };

  const removeTodo = async (id) => {
    const prev = todos;
    // optimistic delete
    setTodos((t) => t.filter((x) => x._id !== id));
    try {
      await deleteTodo(id);
    } catch (e) {
      setErr(e.message);
      // rollback
      setTodos(prev);
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">My To-Do List</h1>

      <form onSubmit={addTodo} className="flex mb-4">
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter a task"
          className="flex-grow border p-2 rounded-l"
        />
        <button className="bg-blue-500 text-white px-4 rounded-r">Add</button>
      </form>

      {err && <div className="mb-3 text-sm text-red-600">{err}</div>}

      {loading ? (
        <div className="text-gray-600">Loading…</div>
      ) : todos.length === 0 ? (
        <div className="text-gray-500">No tasks yet. Add your first one!</div>
      ) : (
        <div className="space-y-2">
          {todos.map((todo) => (
            <TodoCard
              key={todo._id}
              todo={todo}
              onToggle={() => toggleTodo(todo._id)}
              onDelete={() => removeTodo(todo._id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
