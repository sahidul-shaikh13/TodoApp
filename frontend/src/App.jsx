import React, { useEffect, useState } from "react";
import InputTodo from "./components/InputTodo";
import ListTodo from "./components/ListTodo";
import EditTodo from "./components/EditTodo";

function App() {
  const [todos, setTodos] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [selectedTodo, setSelectedTodo] = useState(null);

  const fetchTodos = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/todos");
      const data = await res.json();
      setTodos(data);
    } catch (err) {
      console.error("Failed to fetch todos", err);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <div>
      <InputTodo fetchTodos={fetchTodos} />
      <ListTodo
        todos={todos}
        fetchTodos={fetchTodos}
        onEdit={(todo) => {
          setSelectedTodo(todo);
          setIsEditing(true);
        }}
      />
      {isEditing && (
        <EditTodo
          todo={selectedTodo}
          fetchTodos={fetchTodos}
          onClose={() => {
            setIsEditing(false);
            setSelectedTodo(null);
          }}
        />
      )}
    </div>
  );
}

export default App;
