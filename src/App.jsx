import { useEffect, useState } from "react";

import "./styles/global.css";

import Header from "./components/Header";
import Calendar from "./components/Calendar";
import DayPanel from "./components/DayPanel";
import Analytics from "./components/Analytics";
import BackupControls from "./components/BackupControls";
import AddTask from "./components/AddTask";
import defaultTasks from "./data/defaultTasks";
import NotesPanel from "./components/NotesPanel";
import TaskManager from "./components/TaskManager";

import { saveData, loadData } from "./utils/storage";

function App() {

  const today = new Date().toISOString().split("T")[0];

  const [selectedDate, setSelectedDate] = useState(today);

  const [trackerData, setTrackerData] = useState(loadData());
  const [darkMode, setDarkMode] =
  useState(true);

  useEffect(() => {
    saveData(trackerData);
  }, [trackerData]);useEffect(() => {

  if (darkMode) {

    document.body.classList.remove(
      "light-mode"
    );

  } else {

    document.body.classList.add(
      "light-mode"
    );
  }

}, [darkMode]);

  const initializeDay = (date) => {

  if (!trackerData.dates?.[date]) {

    const taskState =
  trackerData.dailyTasks.map(
    (task) => ({
      id: task.id,
      name: task.name,
      completed: false,
    })
  );

    setTrackerData((prev) => ({

      ...prev,

      dates: {

        ...prev.dates,

        [date]: {

          tasks: taskState,

          missedReason: "",

          notes: "",
            hiddenTasks: [],
        },
      },
    }));
  }
};

  useEffect(() => {
    initializeDay(selectedDate);
  }, [selectedDate]);
const scrollToTop = () => {

  window.scrollTo({

    top: 0,

    behavior: "smooth",
  });
};

const scrollToBottom = () => {

  window.scrollTo({

    top:
      document.body.scrollHeight,

    behavior: "smooth",
  });
};
  return (
    <div className="app">

      <Header
  trackerData={trackerData}
  darkMode={darkMode}
  setDarkMode={setDarkMode}
/>
      <div className="grid-layout">

        <Calendar
          selectedDate={selectedDate}
          setSelectedDate={setSelectedDate}
          trackerData={trackerData}
        />

        <DayPanel
          selectedDate={selectedDate}
          trackerData={trackerData}
          setTrackerData={setTrackerData}
        />
        <NotesPanel
  selectedDate={selectedDate}
  trackerData={trackerData}
  setTrackerData={setTrackerData}
/>

      </div>

      <Analytics trackerData={trackerData} />
      <TaskManager
  trackerData={trackerData}
  setTrackerData={setTrackerData}
  selectedDate={selectedDate}
/>
<div className="scroll-buttons">

  <button
    onClick={scrollToTop}
  >
    ↑
  </button>

  <button
    onClick={scrollToBottom}
  >
    ↓
  </button>

</div>
      <BackupControls
  trackerData={trackerData}
  setTrackerData={setTrackerData}
/>
<AddTask
  trackerData={trackerData}
  setTrackerData={setTrackerData}
/>

    </div>
  );
}

export default App;