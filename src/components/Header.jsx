import {
  FaMoon,
  FaSun,
} from "react-icons/fa";
import {
  useEffect,
  useState,
} from "react";

import { convertGBPToINR }
from "../utils/exchangeRate";

import {
  isDayComplete,
} from "../utils/helpers";

function Header({
  trackerData,
  darkMode,
  setDarkMode,
}) {

  const [inrValue, setInrValue] =
    useState(0);

  const dates =
  Object.keys(
    trackerData.dates || {}
  );

  let rewards = 0;

  dates.forEach((date) => {

    const day =
  trackerData.dates[date];

const completed =
  isDayComplete(
    day.tasks,

    new Date(date)
      .getDay() === 0,

    day.hiddenTasks || []
  );

    if (completed) {

      rewards +=
        new Date(date).getDay() === 0
          ? 5
          : 1;
    }
  });

  useEffect(() => {

  const fetchValue = async () => {

    const value =
      await convertGBPToINR(rewards);

    setInrValue(value);
  };

  fetchValue();

}, [rewards]);
  return (
    <div
      className="glass-card"
      style={{
        padding: "24px 30px",

        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <div>
        <h1
          style={{
            fontSize: "1.8rem",
            fontWeight: "700",
          }}
        >
          Current Affairs Tracker
        </h1>

        <p
          style={{
            opacity: 0.6,
            marginTop: "6px",
          }}
        >
          Track consistency. Build discipline.
        </p>
      </div>

      <div
        style={{
          display: "flex",
          gap: "20px",
          alignItems: "center",
        }}
      >
        <div>
          <p style={{ opacity: 0.6 }}>
            Total Rewards
          </p>

          <div>
  <h2>£{rewards}</h2>

  <p
    style={{
      opacity: 0.6,
      marginTop: "4px",
      fontSize: "0.9rem",
    }}
  >
    ₹{inrValue}
  </p>
</div>
        </div>

        <button
          onClick={() =>
            setDarkMode(!darkMode)
          }
          className="glass-card"
          style={{
            width: "50px",
            height: "50px",
            borderRadius: "50%",
            color: "inherit",
          }}
        >
          {darkMode
            ? <FaSun />
            : <FaMoon />}
        </button>
      </div>
    </div>
  );
}

export default Header;