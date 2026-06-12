import TaskItem from "./TaskItem";
import { isDayComplete } from "../utils/helpers";

function DayPanel({
  selectedDate,
  trackerData,
  setTrackerData,
}) {

  const dayData =
    trackerData.dates?.[selectedDate];

  const selectedDay =
    new Date(selectedDate).getDay();

  const isSunday =
    selectedDay === 0;

  if (!dayData) return null;

  const updateTaskStatus = (
    taskId,
    status
  ) => {

    const updatedTasks =
      dayData.tasks.map((task) =>

        task.id === taskId
          ? {
              ...task,
              status,
            }
          : task
      );

    setTrackerData((prev) => ({

      ...prev,

      dates: {

        ...prev.dates,

        [selectedDate]: {

          ...prev.dates[selectedDate],

          tasks: updatedTasks,
        },
      },
    }));
  };

  const editTask = (
    taskId,
    newName
  ) => {

    const updatedTasks =
      dayData.tasks.map((task) =>
        task.id === taskId
          ? {
              ...task,
              name: newName,
            }
          : task
      );

    setTrackerData((prev) => ({

      ...prev,

      dates: {

        ...prev.dates,

        [selectedDate]: {

          ...prev.dates[selectedDate],

          tasks: updatedTasks,
        },
      },
    }));
  };

  const deleteTask = (taskId) => {

    const updatedTasks =
      dayData.tasks.filter(
        (task) =>
          task.id !== taskId
      );

    setTrackerData((prev) => ({

      ...prev,

      dates: {

        ...prev.dates,

        [selectedDate]: {

          ...prev.dates[selectedDate],

          tasks: updatedTasks,
        },
      },
    }));
  };

  const allCompleted =
  isDayComplete(
    dayData.tasks,
    isSunday,
    dayData.hiddenTasks || []
  );

  const updateReason = (value) => {

    setTrackerData((prev) => ({

      ...prev,

      dates: {

        ...prev.dates,

        [selectedDate]: {

          ...prev.dates[selectedDate],

          missedReason: value,
        },
      },
    }));
  };

  return (
    <div
      className="glass-card"
      style={{
        padding: "24px",
      }}
    >
      <h2 className="section-title">
        {selectedDate}
      </h2>

      <div
        className="task-scroll"
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "16px",
        }}
      >

        {dayData.tasks

          .filter((task) => {

            if (
              dayData.hiddenTasks?.includes(
                task.id
              )
            ) {
              return false;
            }

            if (
              task.id === "revision" &&
              !isSunday
            ) {
              return false;
            }

            return true;
          })

          .map((task) => (

            <TaskItem
              key={task.id}
              task={task}
              updateTaskStatus={
                updateTaskStatus
              }
              editTask={editTask}
              deleteTask={deleteTask}
            />

          ))}

      </div>

      {!allCompleted && (

        <div
          style={{
            marginTop: "24px",
          }}
        >
          <p
            style={{
              marginBottom: "10px",
              opacity: 0.7,
            }}
          >
            Why was the day incomplete?
          </p>

          <textarea
            value={
              dayData.missedReason || ""
            }
            onChange={(e) =>
              updateReason(
                e.target.value
              )
            }
            placeholder="Write reason here..."
            style={{
              width: "100%",
              minHeight: "100px",
              background:
                "rgba(255,255,255,0.05)",
              border: "none",
              outline: "none",
              borderRadius: "16px",
              padding: "16px",
              color: "inherit",
              resize: "none",
            }}
          />
        </div>
      )}

    </div>
  );
}

export default DayPanel;