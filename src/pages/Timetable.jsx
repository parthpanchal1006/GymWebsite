import React, { useMemo, useState } from "react";

function Timetable() {
  const [filter, setFilter] = useState("all");

  const controls = [
    { key: "all", label: "All event" },
    { key: "fitness", label: "Fitness tips" },
    { key: "motivation", label: "Motivation" },
    { key: "workout", label: "Workout" },
  ];

  const timetableRows = useMemo(
    () => [
      {
        time: "6.00am - 8.00am",
        cells: [
          { type: "workout", dark: true, title: "WEIGHT LOOSE", subtitle: "RLefew D. Loee" },
          { type: "fitness", dark: false, title: "Cardio", subtitle: "RLefew D. Loee" },
          { type: "workout", dark: true, title: "Yoga", subtitle: "Keaf Shen" },
          { type: "fitness", dark: false, title: "Fitness", subtitle: "Kimberly Stone" },
          { blank: true, dark: true },
          { type: "motivation", dark: false, title: "Boxing", subtitle: "Rachel Adam" },
          { type: "workout", dark: true, title: "Body Building", subtitle: "Robert Cage" },
        ],
      },
      {
        time: "10.00am - 12.00am",
        cells: [
          { blank: true, dark: false },
          { type: "fitness", dark: true, title: "Fitness", subtitle: "Kimberly Stone" },
          { type: "workout", dark: false, title: "WEIGHT LOOSE", subtitle: "RLefew D. Loee" },
          { type: "motivation", dark: true, title: "Cardio", subtitle: "RLefew D. Loee" },
          { type: "workout", dark: false, title: "Body Building", subtitle: "Robert Cage" },
          { type: "motivation", dark: true, title: "Karate", subtitle: "Donald Grey" },
          { blank: true, dark: false },
        ],
      },
      {
        time: "5.00pm - 7.00pm",
        cells: [
          { type: "fitness", dark: true, title: "Boxing", subtitle: "Rachel Adam" },
          { type: "motivation", dark: false, title: "Karate", subtitle: "Donald Grey" },
          { type: "workout", dark: true, title: "Body Building", subtitle: "Robert Cage" },
          { blank: true, dark: false },
          { type: "workout", dark: true, title: "Yoga", subtitle: "Keaf Shen" },
          { type: "motivation", dark: false, title: "Cardio", subtitle: "RLefew D. Loee" },
          { type: "fitness", dark: true, title: "Fitness", subtitle: "Kimberly Stone" },
        ],
      },
      {
        time: "7.00pm - 9.00pm",
        cells: [
          { type: "motivation", dark: false, title: "Cardio", subtitle: "RLefew D. Loee" },
          { blank: true, dark: true },
          { type: "fitness", dark: false, title: "Boxing", subtitle: "Rachel Adam" },
          { type: "workout", dark: true, title: "Yoga", subtitle: "Keaf Shen" },
          { type: "motivation", dark: false, title: "Karate", subtitle: "Donald Grey" },
          { type: "fitness", dark: true, title: "Boxing", subtitle: "Rachel Adam" },
          { type: "workout", dark: false, title: "WEIGHT LOOSE", subtitle: "RLefew D. Loee" },
        ],
      },
    ],
    []
  );

  return (
    <>
      <section
        className="breadcrumb-section"
        style={{
          backgroundImage: "url('/img/breadcrumb-bg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container">
          <div className="row">
            <div className="col-lg-12 text-center">
              <div className="breadcrumb-text">
                <h2>Timetable</h2>
                <div className="bt-option">
                  <a href="/">Home</a>
                  <a href="/">Pages</a>
                  <span>Services</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="class-timetable-section spad">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="section-title">
                <span>Find Your Time</span>
                <h2>Find Your Time</h2>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="table-controls">
                <ul>
                  {controls.map((item) => (
                    <li
                      key={item.key}
                      className={filter === item.key ? "active" : ""}
                      data-tsfilter={item.key}
                      onClick={() => setFilter(item.key)}
                      style={{ cursor: "pointer" }}
                    >
                      {item.label}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-lg-12">
              <div className="class-timetable">
                <table>
                  <thead>
                    <tr>
                      <th></th>
                      <th>Monday</th>
                      <th>Tuesday</th>
                      <th>Wednesday</th>
                      <th>Thursday</th>
                      <th>Friday</th>
                      <th>Saturday</th>
                      <th>Sunday</th>
                    </tr>
                  </thead>

                  <tbody>
                    {timetableRows.map((row, rowIndex) => (
                      <tr key={rowIndex}>
                        <td className="class-time">{row.time}</td>

                        {row.cells.map((cell, cellIndex) => {
                          if (cell.blank) {
                            return (
                              <td
                                key={cellIndex}
                                className={`blank-td ${cell.dark ? "dark-bg" : ""}`}
                              />
                            );
                          }

                          const matchesFilter =
                            filter === "all" || filter === cell.type;

                          return (
                            <td
                              key={cellIndex}
                              className={`${cell.dark ? "dark-bg " : ""}hover-bg ts-meta`}
                              data-tsmeta={cell.type}
                              style={{
                                opacity: matchesFilter ? 1 : 0.15,
                                pointerEvents: matchesFilter ? "auto" : "none",
                              }}
                            >
                              <h5>{cell.title}</h5>
                              <span>{cell.subtitle}</span>
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Timetable;