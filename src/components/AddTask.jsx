


import { useState } from "react";

function AddTask({
  trackerData,
  setTrackerData,
}) {

  const [taskName, setTaskName] =
    useState("");

  const addTask = () => {

    if (!taskName.trim()) return;

    const taskId = taskName
      .toLowerCase()
      .replaceAll(" ", "-");

    const updatedData = {
      ...trackerData,
    };

    Object.keys(updatedData).forEach(
      (date) => {

        updatedData[date].tasks.push({
          id: taskId,
          name: taskName,
          completed: false,
        });
      }
    );

    setTrackerData(updatedData);

    setTaskName("");
  };

  return (
    <div
      className="glass-card"
      style={{
        padding: "20px",
        marginTop: "24px",
      }}
    >
      <h3
        style={{
          marginBottom: "14px",
        }}
      >
        Add New Target
      </h3>

      <div
        style={{
          display: "flex",
          gap: "12px",
        }}
      >
        <input
          value={taskName}
          onChange={(e) =>
            setTaskName(e.target.value)
          }

          placeholder="Enter task name"

          style={{
            flex: 1,

            background:
              "rgba(255,255,255,0.05)",

            border: "none",

            outline: "none",

            borderRadius: "16px",

            padding: "14px",

            color: "inherit",
          }}
        />

        <button
          onClick={addTask}
          className="glass-card"
          style={{
            padding: "14px 18px",
            color: "inherit",
          }}
        >
          Add
        </button>
      </div>
    </div>
  );
}

export default AddTask;