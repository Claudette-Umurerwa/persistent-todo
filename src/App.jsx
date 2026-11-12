import { useState, useEffect } from "react";
import "./App.css";

import FilterBar from "./components/FilterBar";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

export default function App() {

  // 1. Load tasks from localStorage using lazy initialization
  const [tasks, setTasks] = useState(() => {
    try {
      const savedTasks = localStorage.getItem("tasks");

      if (savedTasks) {
        const parsedTasks = JSON.parse(savedTasks);

        return Array.isArray(parsedTasks) ? parsedTasks : [];
      }

      return [];
    } catch (error) {
      console.error("Error loading tasks:", error);
      return [];
    }
  });

  const [filter, setFilter] = useState("all");

  // 2. Save tasks whenever the tasks state changes
  useEffect(() => {
    try {
      localStorage.setItem("tasks", JSON.stringify(tasks));
    } catch (error) {
      console.error("Error saving tasks:", error);
    }
  }, [tasks]);

  // Add a new task
  function addTask(title) {
    const newTask = {
      id: crypto.randomUUID(),
      title: title,
      done: false,
    };

    setTasks((previousTasks) => [
      ...previousTasks,
      newTask,
    ]);
  }

  // Complete or uncomplete a task
  function toggleTask(id) {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === id
          ? { ...task, done: !task.done }
          : task
      )
    );
  }

  // Delete a task
  function deleteTask(id) {
    setTasks((previousTasks) =>
      previousTasks.filter((task) => task.id !== id)
    );
  }

  // Remove completed tasks
  function clearCompleted() {
    setTasks((previousTasks) =>
      previousTasks.filter((task) => !task.done)
    );
  }

  // Filter tasks
  const visibleTasks = tasks.filter((task) => {
    if (filter === "active") return !task.done;
    if (filter === "done") return task.done;

    return true;
  });

  // Count remaining tasks
  const remaining = tasks.filter(
    (task) => !task.done
  ).length;

  // 4. Update browser tab title
  useEffect(() => {
    document.title = `Tasks remaining: ${remaining}`;
  }, [remaining]);

  return (
    <main className="app-container">

      <h1>My Task Manager</h1>

      <p className="subtitle">
        Organize your daily activities
      </p>

      {/* Add new tasks */}
      <TaskForm onAdd={addTask} />

      {/* Filter tasks */}
      <FilterBar
        filter={filter}
        onChange={setFilter}
      />

      {/* Display tasks */}
      <TaskList
        tasks={visibleTasks}
        onToggle={toggleTask}
        onDelete={deleteTask}
      />

      {/* Task summary */}
      <footer className="task-footer">

        <p>
          {remaining}{" "}
          {remaining === 1 ? "task" : "tasks"} remaining
        </p>

        {tasks.some((task) => task.done) && (
          <button onClick={clearCompleted}>
            Clear completed
          </button>
        )}

      </footer>

    </main>
  );
}