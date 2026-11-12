import { useState, useEffect, useRef } from "react";
import "./taskform.css";

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState("");

  // 3. Create a reference to the input
  const inputRef = useRef(null);

  // Automatically focus the input when the component mounts
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  function handleSubmit(e) {
    e.preventDefault();

    const clean = title.trim();

    if (!clean) return;

    onAdd(clean);
    setTitle("");

    // Keep the input focused after adding a task
    inputRef.current?.focus();
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>

      <input
        ref={inputRef}
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter a new task..."
      />

      <button type="submit">
        Add Task
      </button>

    </form>
  );
}