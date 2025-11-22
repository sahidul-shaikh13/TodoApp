import React, { useEffect, useState } from "react";

const EditTodo = ({ todo = null, onClose = () => {}, fetchTodos }) => {
  const [description, setDescription] = useState("");

  useEffect(() => {
    setDescription(todo?.description || "");
  }, [todo]);

  if (!todo) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const body = { todo_id: todo.todo_id, description };
    try {
      const res = await fetch("http://localhost:8080/api/todos", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (res.ok) {
        if (typeof fetchTodos === "function") await fetchTodos();
        onClose();
      } else {
        console.error("Update failed", res.statusText);
      }
    } catch (err) {
      console.error("Update error", err.message);
    }
  };

  return (
    <div style={overlayStyle} onClick={onClose}>
      <div style={modalStyle} onClick={(e) => e.stopPropagation()}>
        <h5>Edit Todo</h5>
        <form onSubmit={handleSubmit} className="mt-3">
          <div className="mb-3">
            <input
              type="text"
              className="form-control"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>
          <div className="d-flex justify-content-end">
            <button
              type="button"
              className="btn btn-secondary me-2"
              onClick={onClose}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const overlayStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: "rgba(0,0,0,0.5)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 1050,
};

const modalStyle = {
  background: "#fff",
  padding: 20,
  borderRadius: 6,
  width: "90%",
  maxWidth: 480,
  boxShadow: "0 6px 18px rgba(0,0,0,0.2)",
};

export default EditTodo;
