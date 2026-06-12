import { useState } from "react";

function TaskManager({
  trackerData,
  setTrackerData,
  selectedDate,
}) {

  const [dailyTask, setDailyTask] =
    useState("");

  const [oneTimeTask, setOneTimeTask] =
    useState("");
    const [editingTaskId, setEditingTaskId] =
  useState(null);

const [editingValue, setEditingValue] =
  useState("");

  const addDailyTask = () => {

    if (!dailyTask.trim()) return;

    const newTask = {
  id: Date.now().toString(),
  name: dailyTask,
  status: "pending",
};

    setTrackerData((prev) => {

      const updatedDates = {
        ...prev.dates,
      };

      Object.keys(updatedDates)
        .forEach((date) => {

          updatedDates[date] = {

            ...updatedDates[date],

            tasks: [
              ...updatedDates[date].tasks,
              {
                ...newTask,
              },
            ],
          };
        });

      return {

        ...prev,

        dailyTasks: [
          ...prev.dailyTasks,
          {
            id: newTask.id,
            name: newTask.name,
          },
        ],

        dates: updatedDates,
      };
    });

    setDailyTask("");
  };

  const addOneTimeTask = () => {

    if (!oneTimeTask.trim()) return;

    const newTask ={
  id: Date.now().toString(),
  name: oneTimeTask,
  status: "pending",
  oneTime: true,
};

    setTrackerData((prev) => ({

      ...prev,

      dates: {

        ...prev.dates,

        [selectedDate]: {

          ...prev.dates[selectedDate],

          tasks: [
            ...prev.dates[selectedDate].tasks,
            newTask,
          ],
        },
      },
    }));

    setOneTimeTask("");
  };
  const startEditTask = (task) => {

  setEditingTaskId(task.id);
  setEditingValue(task.name);
};

const saveTaskEdit = (taskId) => {

  setTrackerData((prev) => {

    const updatedDates = {
      ...prev.dates,
    };

    Object.keys(updatedDates)
      .forEach((date) => {

        updatedDates[date] = {

          ...updatedDates[date],

          tasks:
            updatedDates[date].tasks.map(
              (task) =>
                task.id === taskId
                  ? {
                      ...task,
                      name: editingValue,
                    }
                  : task
            ),
        };
      });

    return {

      ...prev,

      dailyTasks:
        prev.dailyTasks.map(
          (task) =>
            task.id === taskId
              ? {
                  ...task,
                  name: editingValue,
                }
              : task
        ),

      dates: updatedDates,
    };
  });

  setEditingTaskId(null);
  setEditingValue("");
};
const deleteDailyTask = (taskId) => {

  setTrackerData((prev) => {

    const updatedDates = {
      ...prev.dates,
    };

    Object.keys(updatedDates)
      .forEach((date) => {

        updatedDates[date] = {

          ...updatedDates[date],

          tasks:
            updatedDates[date].tasks.filter(
              (task) =>
                task.id !== taskId
            ),
        };
      });

    return {

      ...prev,

      dailyTasks:
        prev.dailyTasks.filter(
          (task) =>
            task.id !== taskId
        ),

      dates: updatedDates,
    };
  });
};
const deleteTodayTask = (taskId) => {

  setTrackerData((prev) => ({

    ...prev,

    dates: {

      ...prev.dates,

      [selectedDate]: {

        ...prev.dates[selectedDate],

        hiddenTasks: [

          ...(prev.dates[selectedDate]
            .hiddenTasks || []),

          taskId,
        ],
      },
    },
  }));
};

const deleteOneTimeTask = (taskId) => {

  setTrackerData((prev) => ({

    ...prev,

    dates: {

      ...prev.dates,

      [selectedDate]: {

        ...prev.dates[selectedDate],

        tasks:
          prev.dates[
            selectedDate
          ].tasks.filter(
            (task) =>
              task.id !== taskId
          ),
      },
    },
  }));
};
  return (
    <div
      className="glass-card"
      style={{
        padding: "24px",
        marginTop: "24px",
      }}
    >
      <h2>Task Manager</h2>

      <div
        style={{
          marginTop: "20px",
        }}
      >
        <h3>Daily Tasks</h3>

        <input
        className="task-input"
          value={dailyTask}
          onChange={(e) =>
            setDailyTask(e.target.value)
          }
          placeholder="Add Daily Task"
        />

        <button
          className="primary-btn"
          onClick={addDailyTask}
        >
          Add Daily Task
        </button>
          <hr />
<div className="task-list">
{trackerData.dailyTasks.map(
  (task) => (

    <div
  key={task.id}
  className="task-row"
>

      {editingTaskId === task.id ? (

        <>
          <input
          className="task-input"
            value={editingValue}
            onChange={(e) =>
              setEditingValue(
                e.target.value
              )
            }
          />

          <button
            onClick={() =>
              saveTaskEdit(
                task.id
              )
            }
            className="primary-btn"
          >
            Save
          </button>
        </>

      ) : (

    <>
  <span>{task.name}</span>

  <div className="task-actions">

    <button
      className="primary-btn"
      onClick={() =>
        startEditTask(task)
      }
    >
      Edit
    </button>

    <button
      className="primary-btn"
      onClick={() =>
        deleteTodayTask(task.id)
      }
    >
      Delete Today
    </button>

    <button
      className="primary-btn"
      onClick={() =>
        deleteDailyTask(task.id)
      }
    >
      Delete Permanently
    </button>

  </div>
</>
      )}

    </div>
  )
)}
</div>
      </div>

      <div
        style={{
          marginTop: "24px",
        }}
      >
        <h3>One-Time Tasks</h3>

        <input
        className="task-input"
          value={oneTimeTask}
          onChange={(e) =>
            setOneTimeTask(e.target.value)
          }
          placeholder="Add One-Time Task"
        />

        <button
            className="primary-btn"
          onClick={addOneTimeTask}
        >
          Add One-Time Task
        </button>
        <hr />
<div className="task-list">
{trackerData.dates[
  selectedDate
]?.tasks

  ?.filter(
    (task) =>
      task.oneTime
  )

  .map((task) => (

    <div key={task.id}>

      {task.name}

      <button
        className="primary-btn"
        onClick={() =>
          deleteOneTimeTask(
            task.id
          )
        }
      >
        Delete
      </button>

    </div>
  ))}</div>
      </div>
    </div>
  );
}

export default TaskManager;