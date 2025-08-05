import React, { useEffect, useState } from "react";

const ToDo = () => {
  const [inputValue, setInputValue] = useState("");
  const [inputtasks, setTasks] = useState([]);

  // GET todos from API
  const GetTodos = async () => {
    try {
      const response = await fetch(
        "https://playground.4geeks.com/todo/users/myURL"
      );
      
      if (!response.ok) {
        throw new Error("Failed to fetch todos");
      }
      
      const data = await response.json();
      console.log("API Response:", data);
      
      // Handle the API response structure properly
      if (data.todos && Array.isArray(data.todos)) {
        setTasks(data.todos);
      } else if (Array.isArray(data)) {
        setTasks(data);
      } else {
        setTasks([]);
      }
    } catch (error) {
      console.error("Error loading tasks:", error);
      setTasks([]);
    }
  };

  // Load tasks on component mount
  useEffect(() => {
    GetTodos();
  }, []);

  // POST new todo
  const PostAtodo = async () => {
    if (!inputValue.trim()) return; // Don't post empty tasks
    
    try {
      const response = await fetch(
        "https://playground.4geeks.com/todo/todos/myURL",
        {
          method: "POST",
          body: JSON.stringify({
            label: inputValue,
            is_done: false,
          }),
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to create todo");
      }

      // Refresh the todo list after posting
      await GetTodos();
    } catch (error) {
      console.error("Error creating todo:", error);
      alert("Could not create task");
    }
  };

  // DELETE todo w/ FETCH
  const handleDelete = async (taskId) => {
    try {
      const response = await fetch(
        `https://playground.4geeks.com/todo/todos/${taskId}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete");
      }

      // Update tasks in state
      setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
    } catch (error) {
      console.error("Delete error:", error);
      alert("Could not delete task");
    }
  };

  // detect Enter key press
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      PostAtodo();
      setInputValue("");
    }
  };

  return (
    <div className="toDo text-center mt-4 container">
      <div className="mb-4">
        <h1>
          <strong>Your TO DO List</strong>
        </h1>
      </div>

      {/* Input field for new tasks */}
      <input
        type="text"
        className="form-control mb-4"
        onKeyDown={handleKeyDown}
        onChange={(e) => setInputValue(e.target.value)}
        value={inputValue}
        placeholder="Enter your Task Here"
      />

      <ul>
        {/* Render tasks from API */}
        {inputtasks.map((task) => (
          <li key={task.id} style={{ listStyle: "none", padding: "10px", border: "1px solid #ccc", margin: "5px 0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span>{task.label}</span>
            <i
              className="fa-solid fa-trash-can"
              onClick={() => handleDelete(task.id)}
              style={{ cursor: "pointer", color: "red" }}
            ></i>
          </li>
        ))}
      </ul>

      {/* Display task count */}
      <div className="task-count">
        <p>You have {inputtasks.length} tasks</p>
      </div>
    </div>
  );
};

export default ToDo;