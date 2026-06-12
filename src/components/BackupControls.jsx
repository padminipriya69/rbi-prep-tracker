function BackupControls({
  trackerData,
  setTrackerData,
}) {

  const exportData = () => {

    const blob = new Blob(
      [JSON.stringify(trackerData)],

      {
        type: "application/json",
      }
    );

    const url =
      URL.createObjectURL(blob);

    const a =
      document.createElement("a");

    a.href = url;

    a.download =
      "ca-tracker-backup.json";

    a.click();
  };

  const importData = (event) => {

    const file =
      event.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = (e) => {

      const imported =
        JSON.parse(e.target.result);

      setTrackerData(imported);
    };

    reader.readAsText(file);
  };

  return (
    <div
      style={{
        display: "flex",
        gap: "12px",
        marginTop: "24px",
      }}
    >
      <button
        onClick={exportData}

        className="glass-card"

        style={{
          padding: "14px 20px",
          color: "inherit",
        }}
      >
        Export Backup
      </button>

      <label
        className="glass-card"

        style={{
          padding: "14px 20px",
          cursor: "pointer",
        }}
      >
        Import Backup

        <input
          type="file"
          hidden
          onChange={importData}
        />
      </label>
    </div>
  );
}

export default BackupControls;