import React, { useState } from "react";

const InputTodo = ({ fetchTodos }) => {
  const [description, setDescription] = useState("");
  const handleSubmit = async (e) => {
    e.preventDefault();
    const body = { description };
    try {
      const createTodo = await fetch("http://localhost:8080/api/todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (createTodo.ok) {
        setDescription("");
        if (typeof fetchTodos === "function") fetchTodos();
      } else {
        console.error("Create todo failed", createTodo.statusText);
      }
    } catch (error) {
      console.log("Error For TodoCreation " + error);
    }
  };

  return (
    <div className="container-fluid">
      <div className="d-flex justify-content-center mt-md-4">
        <div className="w-100 px-3" style={{ maxWidth: 420 }}>
          <form className="d-flex" onSubmit={handleSubmit}>
            <input
              type="text"
              className="form-control"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
            <button className="btn btn-primary ms-2" type="submit">
              Add
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default InputTodo;
