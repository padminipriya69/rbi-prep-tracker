
import {
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

import { motion } from "framer-motion";

import { useState } from "react";

import { isDayComplete } from "../utils/helpers";

function Calendar({
  selectedDate,
  setSelectedDate,
  trackerData,
}) {

  const today = new Date()
    .toISOString()
    .split("T")[0];
    const maxDate = new Date();

maxDate.setDate(
  maxDate.getDate() + 7
);

const maxDateString =
  maxDate
    .toISOString()
    .split("T")[0];

  const current = new Date();

  const [month, setMonth] = useState(
    current.getMonth()
  );

  const [year, setYear] = useState(
    current.getFullYear()
  );

  const totalDays = new Date(
    year,
    month + 1,
    0
  ).getDate();

  const firstDay = new Date(
    year,
    month,
    1
  ).getDay();

  const days = Array.from(
    { length: totalDays },
    (_, i) => i + 1
  );

  const getDateString = (day) => {

    return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  };

  const previousMonth = () => {

    if (month === 0) {
      setMonth(11);
      setYear((prev) => prev - 1);
    } else {
      setMonth((prev) => prev - 1);
    }
  };

  const nextMonth = () => {

    const viewingCurrentMonth =
      month === current.getMonth() &&
      year === current.getFullYear();

    if (viewingCurrentMonth) return;

    if (month === 11) {
      setMonth(0);
      setYear((prev) => prev + 1);
    } else {
      setMonth((prev) => prev + 1);
    }
  };

  return (
    <div
      className="glass-card calendar-scroll"
      style={{
        padding: "24px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "24px",
        }}
      >
        <button
          onClick={previousMonth}
          className="glass-card"
          style={{
            width: "40px",
            height: "40px",
            color: "inherit",
          }}
        >
          <FaChevronLeft />
        </button>

        <h2 className="section-title">
          {new Date(
            year,
            month
          ).toLocaleString("default", {
            month: "long",
            year: "numeric",
          })}
        </h2>

        <button
          onClick={nextMonth}
          className="glass-card"
          style={{
            width: "40px",
            height: "40px",
            color: "inherit",
          }}
        >
          <FaChevronRight />
        </button>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(7, 1fr)",
          gap: "12px",
        }}
      >
        {[
          "Sun",
          "Mon",
          "Tue",
          "Wed",
          "Thu",
          "Fri",
          "Sat",
        ].map((day) => (
          <div
            key={day}
            style={{
              textAlign: "center",
              opacity: 0.5,
              fontSize: "0.9rem",
            }}
          >
            {day}
          </div>
        ))}

        {Array.from({ length: firstDay }).map(
          (_, i) => (
            <div key={i}></div>
          )
        )}

        {days.map((day) => {

        const fullDate =
  getDateString(day);

const isFuture =
  fullDate > maxDateString;

const isPlanned =
  fullDate > today &&
  fullDate <= maxDateString;

const isSelected =
  selectedDate === fullDate;

          const isSunday =
            new Date(fullDate).getDay() === 0;

          const completed =
  trackerData.dates[fullDate]?.tasks
    ? isDayComplete(
        trackerData.dates[fullDate]
          .tasks,
        isSunday,
        trackerData.dates[
          fullDate
        ]?.hiddenTasks || []
      )
    : false;

          return (
            <motion.div
              whileHover={{ scale: 1.05 }}

              key={day}

              onClick={() => {
                if (!isFuture) {
                  setSelectedDate(fullDate);
                }
              }}

              style={{
                aspectRatio: "1",

                borderRadius: "18px",

                background: completed
  ? "rgba(62, 221, 83, 0.22)"
  : isPlanned
  ? "rgba(59,130,246,0.15)"
  : "rgba(255,255,255,0.05)",
  
  boxShadow: completed
    ? "0 0 12px rgba(74,222,128,0.15)"
    : "none",

                opacity:
  isFuture
    ? 0.3
    : isPlanned
    ? 0.7
    : 1,

                border: isSelected
                  ? "2px solid white"
                  : "1px solid transparent",

                display: "flex",
                alignItems: "center",
                justifyContent: "center",

                cursor: isFuture
                  ? "not-allowed"
                  : "pointer",
              }}
            >
              {day}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export default Calendar;