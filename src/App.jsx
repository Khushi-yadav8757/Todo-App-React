import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all");
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("todos"));
    if (saved) setTodos(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (!task.trim()) return;
    setTodos([...todos, { text: task, done: false }]);
    setTask("");
  };

  const deleteTodo = (i) => {
    setTodos(todos.filter((_, index) => index !== i));
  };

  const toggleTodo = (i) => {
    const updated = [...todos];
    updated[i].done = !updated[i].done;
    setTodos(updated);
  };

  const editTodo = (i) => {
    const newText = prompt("Edit task:", todos[i].text);
    if (newText) {
      const updated = [...todos];
      updated[i].text = newText;
      setTodos(updated);
    }
  };

  const filteredTodos = todos.filter((t) => {
    if (filter === "active") return !t.done;
    if (filter === "completed") return t.done;
    return true;
  });

  return (
    <div className={dark ? "app dark" : "app"}>
      <div className="card">
        <h1>✨ Pro Todo</h1>

        <button className="toggle" onClick={() => setDark(!dark)}>
          {dark ? "☀️ Light" : "🌙 Dark"}
        </button>

        <div className="input-box">
          <input
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Enter task..."
          />
          <button onClick={addTodo}>Add</button>
        </div>

        <div className="filters">
          <button onClick={() => setFilter("all")}>All</button>
          <button onClick={() => setFilter("active")}>Active</button>
          <button onClick={() => setFilter("completed")}>Done</button>
        </div>

        <ul>
          {filteredTodos.map((todo, i) => (
            <li key={i} className={todo.done ? "done" : ""}>
              <span onClick={() => toggleTodo(i)}>
                {todo.text}
              </span>

              <div>
                <button onClick={() => editTodo(i)}>✏️</button>
                <button onClick={() => deleteTodo(i)}>❌</button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;