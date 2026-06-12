export const saveData = (data) => {

  localStorage.setItem(
    "caTrackerData",
    JSON.stringify(data)
  );
};

export const loadData = () => {

  const saved =
    localStorage.getItem(
      "caTrackerData"
    );

  if (!saved) {

    return {
      dailyTasks: [],
      dates: {},
    };
  }

  const parsed =
    JSON.parse(saved);

  // Old format migration

  if (!parsed.dailyTasks) {

    return {
      dailyTasks: [],
      dates: parsed,
    };
  }

  return parsed;
};