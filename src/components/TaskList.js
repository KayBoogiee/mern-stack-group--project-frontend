import React from "react";

function TaskList({ tasks, updateTask, deleteTask }) {
  return (
    <ul>
      {tasks.map((task) => (
        <li key={task._id} style={{ marginBottom: "10px" }}>
          <strong>{task.title}</strong> - {task.description} 
          <button 
            onClick={() => updateTask(task._id, { completed: !task.completed })}
            style={{ marginLeft: "10px" }}
          >
            {task.completed ? "Undo" : "Complete"}
          </button>
          <button 
            onClick={() => deleteTask(task._id)}
            style={{ marginLeft: "5px" }}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}

export default TaskList;
