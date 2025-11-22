import React from "react";

const ListTodo = ({ todos = [], fetchTodos, onEdit }) => {
  console.log(todos);

  const handleDelete = async (item) => {
    try {
      const body = { todo_id: item.todo_id };
      const response = await fetch("http://localhost:8080/api/todos", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (response.ok) {
        if (typeof fetchTodos === "function") fetchTodos();
      } else {
        console.error("Delete failed", response.statusText);
      }
    } catch (error) {
      console.error("Delete Error", error.message);
    }
  };

  return (
    <div>
      <table className="table center-table table-bordered table-striped mt-md-4 w-10">
        <thead>
          <tr>
            <th>Description</th>
            <th>Edit</th>
            <th>Delete</th>
          </tr>
        </thead>
        <tbody>
          {todos.map((item) => (
            <tr key={item.todo_id}>
              <td>{item.description}</td>
              <td className="d-flex gap-2">
                <button
                  className="btn btn-sm btn-primary"
                  onClick={() => onEdit && onEdit(item)}
                >
                  Edit
                </button>
                </td>
                <td>
                <button 
                  className="btn btn-sm btn-danger"
                  onClick={() => handleDelete(item)}
                >
                  Delete
                </button>
                </td>
               
              
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ListTodo;
