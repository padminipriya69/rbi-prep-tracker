function NotesPanel({
  selectedDate,
  trackerData,
  setTrackerData,
}) {

  const notes =
    trackerData.dates?.[selectedDate]
      ?.notes || "";

  const updateNotes = (value) => {

  setTrackerData((prev) => ({

    ...prev,

    dates: {

      ...prev.dates,

      [selectedDate]: {

        ...prev.dates[selectedDate],

        notes: value,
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
      <h2
        style={{
          marginBottom: "18px",
        }}
      >
        Daily Notes
      </h2>

      <textarea
        value={notes}

        onChange={(e) =>
          updateNotes(e.target.value)
        }

        placeholder="Write your notes here..."

        style={{
          width: "100%",
          minHeight: "180px",

          background:
            "rgba(255,255,255,0.05)",

          border: "none",

          outline: "none",

          borderRadius: "18px",

          padding: "18px",

          color: "inherit",

          resize: "vertical",
        }}
      />
    </div>
  );
}

export default NotesPanel;