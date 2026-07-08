import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");

  return (
    <div>
      <h1>My First React App</h1>

      <p>
        Hello! My name is Najuu. I am learning React and building my first
        React application.
      </p>

      <h2>Counter: {count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>

      <button onClick={() => setCount(count - 1)}>
        Decrease
      </button>

      <button onClick={() => setCount(0)}>
        Reset
      </button>

      <p>
        {count % 2 === 0 ? "Even Number" : "Odd Number"}
      </p>

      <h2>Enter your name</h2>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      {name && (
        <p>
          Hello, {name}! Welcome to my React app.
        </p>
      )}
    </div>
  );
}

export default App;