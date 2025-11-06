import { useState } from "react";
import "./App.css";

// ✅ Props Example
function Greeting({ name }) {
  return <h2>Hello, {name}! 👋</h2>;
}

// ✅ Component Example
function JSXExample() {
  return (
    <div>
      <h3>This is JSX in action!</h3>
      <p>JSX allows HTML inside JavaScript.</p>
    </div>
  );
}

// ✅ List + Keys Example
function TodoList({ todos }) {
  return (
    <ul>
      {todos.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}

function App() {
  // ✅ State Example
  const [count, setCount] = useState(0);

  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  // ✅ Events + Forms Example
  const handleSubmit = (e) => {
    e.preventDefault();
    if (task.trim() === "") return;

    setTodos([...todos, task]);
    setTask("");
  };

  return (
    <div className="container">
      <h1>React Concepts Demo ✅</h1>

      {/* Props */}
      <Greeting name="Mayank" />

      {/* JSX */}
      <JSXExample />

      {/* State + Events */}
      <button onClick={() => setCount(count + 1)}>
        Clicked {count} times
      </button>

      {/* Form */}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Add a todo"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      {/* List + Keys */}
      <TodoList todos={todos} />

    </div>
  );
}

export default App;
