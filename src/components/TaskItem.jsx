import {
  FaTrash,
  FaEdit,
  FaCheck,
} from "react-icons/fa";

import { useState } from "react";

function TaskItem({
  task,
  updateTaskStatus,
  editTask,
  deleteTask,
}) {

  const [editing, setEditing] =
    useState(false);

  const [value, setValue] =
    useState(task.name);

  const saveEdit = () => {

    if (!value.trim()) return;

    editTask(task.id, value);

    setEditing(false);
  };

  return (

    <div
      style={{
        background:
          "rgba(255,255,255,0.04)",

        padding: "18px",

        borderRadius: "18px",

        display: "flex",

        justifyContent:
          "space-between",

        alignItems: "center",

        gap: "14px",
      }}
    >

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "14px",
          flex: 1,
        }}
      >

        <div className="status-group">

          <button
            className={
              task.status ===
              "pending"
                ? "status-btn status-active"
                : "status-btn"
            }

            onClick={() =>
              updateTaskStatus(
                task.id,
                "pending"
              )
            }
          >
            🟡
          </button>

          <button
            className={
              task.status ===
              "completed"
                ? "status-btn status-active"
                : "status-btn"
            }

            onClick={() =>
              updateTaskStatus(
                task.id,
                "completed"
              )
            }
          >
            🟢
          </button>

          <button
            className={
              task.status ===
              "incomplete"
                ? "status-btn status-active"
                : "status-btn"
            }

            onClick={() =>
              updateTaskStatus(
                task.id,
                "incomplete"
              )
            }
          >
            🔴
          </button>

        </div>

        {editing ? (

          <input
            value={value}

            onChange={(e) =>
              setValue(
                e.target.value
              )
            }

            className="task-input"

            style={{
              flex: 1,
            }}
          />

        ) : (

          <div>

            <span>
              {task.name}
            </span>

            <p
              className={`status-label ${task.status}`}
            >

              {task.status ===
                "completed" &&
                "✓ Completed"}

              {task.status ===
                "pending" &&
                "⏳ Pending"}

              {task.status ===
                "incomplete" &&
                "✕ Incomplete"}

            </p>

          </div>

        )}

      </div>

      <div
        style={{
          display: "flex",
          gap: "10px",
        }}
      >

        {editing ? (

          <button
            onClick={saveEdit}
            className="primary-btn"
          >
            <FaCheck />
          </button>

        ) : (

          <button
            onClick={() =>
              setEditing(true)
            }
            className="primary-btn"
          >
            <FaEdit />
          </button>

        )}

        <button
          onClick={() =>
            deleteTask(task.id)
          }
          className="primary-btn"
        >
          <FaTrash />
        </button>

      </div>

    </div>
  );
}

export default TaskItem;