import React, { useState, useEffect } from "react";
import ReactDOM from "react-dom/client";
// import "tailwindcss/tailwind.css";

function TuduList() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState("");

  // 🧠 Load from localStorage on first render
  useEffect(() => {
    const savedTodos = JSON.parse(localStorage.getItem("todos")) || [];
    setTodos(savedTodos);
  }, []);

  // 💾 Save to localStorage whenever todos change
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // ➕ Add new task
  const handleAddTodo = () => {
    if (inputValue.trim()) {
      setTodos([
        ...todos,
        { id: Date.now(), text: inputValue, completed: false },
      ]);
      setInputValue("");
    }
  };

  // ❌ Delete task
  const handleDeleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // 🔄 Toggle complete
  const handleToggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  return (
    <div className="max-w-lg mx-auto mt-10 p-6 bg-white rounded-2xl shadow-lg border border-gray-200">
      <h1 className="text-3xl font-bold text-center mb-6 text-blue-700">
        📝 Todo List
      </h1>

      {/* Input + Add Button */}
      <div className="flex mb-5">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAddTodo()}
          placeholder="Add a new task..."
          className="flex-1 p-2 border rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={handleAddTodo}
          className="bg-blue-500 text-white px-5 py-2 rounded-r-md hover:bg-blue-600 transition"
        >
          Add
        </button>
      </div>

      {/* Todo List */}
      <ul className="space-y-3">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className={`flex justify-between items-center border p-3 rounded-md transition ${
              todo.completed
                ? "bg-green-50 border-green-300"
                : "bg-gray-50 border-gray-300"
            }`}
          >
            {/* Left side: checkbox + text */}
            <div className="flex items-center">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => handleToggleComplete(todo.id)}
                className="mr-3 h-5 w-5 accent-blue-600"
              />
              <span
                className={`text-lg ${
                  todo.completed
                    ? "line-through text-gray-500"
                    : "text-gray-800 font-medium"
                }`}
              >
                {todo.text}
              </span>
            </div>

            {/* Right side: Delete Button */}
            <button
              onClick={() => handleDeleteTodo(todo.id)}
              className="bg-red-500 text-white px-3 py-1.5 rounded-md hover:bg-red-600 transition"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      {/* No tasks message */}
      {todos.length === 0 && (
        <p className="text-center text-gray-500 mt-6">No tasks yet ✨</p>
      )}
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<TuduList />);

export default TuduList;
