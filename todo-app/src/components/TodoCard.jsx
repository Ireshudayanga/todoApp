export default function TodoCard({ todo, onToggle, onDelete }) {
  return (
    <div className="flex items-center justify-between p-3 bg-white shadow rounded">
      <span
        onClick={onToggle}
        className={`flex-1 cursor-pointer ${
          todo.done ? "line-through text-gray-500" : ""
        }`}
      >
        {todo.text}
      </span>
      <button
        onClick={onDelete}
        className="ml-2 text-red-500 font-bold"
      >
        X
      </button>
    </div>
  );
}
