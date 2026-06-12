import { isDayComplete }
from "../utils/helpers";

function Analytics({
  trackerData,
}) {

  const dates =
    Object.keys(
      trackerData.dates || {}
    );

  let completedDays = 0;

  let totalRewards = 0;

  dates.forEach((date) => {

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

      completedDays++;

      totalRewards +=
        new Date(date)
          .getDay() === 0
          ? 5
          : 1;
    }
  });

  const sortedDates =
    [...dates].sort();

  let streak = 0;

  sortedDates.forEach(
    (date) => {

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

        streak = 0;
      }
    }
  );

  const completionRate =
    dates.length > 0
      ? Math.round(
          (
            completedDays /
            dates.length
          ) * 100
        )
      : 0;

  const stats = [
    {
      title:
        "Current Streak",
      value:
        `${streak} Days`,
    },
    {
      title:
        "Completion Rate",
      value:
        `${completionRate}%`,
    },
    {
      title:
        "Completed Days",
      value:
        completedDays,
    },
    {
      title:
        "Total Earnings",
      value:
        `£${totalRewards}`,
    },
  ];

  return (

    <div
      className=
        "analytics-grid"
    >

      {stats.map(
        (stat) => (

          <div
            key={
              stat.title
            }
            className=
              "glass-card"
            style={{
              padding:
                "24px",
            }}
          >

            <p
              style={{
                opacity:
                  0.6,
              }}
            >
              {stat.title}
            </p>

            <h2
              style={{
                marginTop:
                  "10px",
              }}
            >
              {stat.value}
            </h2>

          </div>
        )
      )}

    </div>
  );
}

export default Analytics;