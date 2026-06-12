export const getVisibleTasks = (
  tasks,
  isSunday,
  hiddenTasks = []
) => {

  return (tasks || []).filter(
    (task) => {

      if (
        hiddenTasks.includes(task.id)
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
    }
  );
};

export const isDayComplete = (
  tasks,
  isSunday,
  hiddenTasks = []
) => {

  const visibleTasks =
    getVisibleTasks(
      tasks,
      isSunday,
      hiddenTasks
    );

  return (
    visibleTasks.length > 0 &&

    visibleTasks.every(
      (task) =>
        (task.status ||
          "pending") ===
        "completed"
    )
  );
};
export const calculateStreak = (
  trackerData
) => {

  const dates = Object.keys(
    trackerData.dates || {}
  ).sort();

  let streak = 0;

  for (
    let i = dates.length - 1;
    i >= 0;
    i--
  ) {

    const date = dates[i];

   const completed =
  isDayComplete(
    trackerData.dates[
      date
    ]?.tasks,

    new Date(
      date
    ).getDay() === 0,

    trackerData.dates[
      date
    ]?.hiddenTasks || []
  );

    if (completed) {

      streak++;

    } else {

      break;
    }
  }

  return streak;
};