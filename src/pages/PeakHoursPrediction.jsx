import React, { useState, useEffect } from "react";
import "./PeakHours.css";

function generateFakeDayData() {
  return Array.from({ length: 24 }, () => Math.floor(Math.random() * 100));
}

const PeakHoursPrediction = () => {
  const [selectedDay, setSelectedDay] = useState("Monday");
  const [hourlyData, setHourlyData] = useState(generateFakeDayData());
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    setHourlyData(generateFakeDayData());
    setAnimated(false);

    setTimeout(() => setAnimated(true), 100);
  }, [selectedDay]);

  const maxValue = Math.max(...hourlyData);
  const minValue = Math.min(...hourlyData);
  const maxHour = hourlyData.indexOf(maxValue);
  const minHour = hourlyData.indexOf(minValue);

  return (
    <div className="parking-bg">
      <div className="peak-container">
        <h2>Peak Hours Prediction</h2>

        <div className="day-selector">
          <label>Select Day:</label>
          <select
            value={selectedDay}
            onChange={(e) => setSelectedDay(e.target.value)}
          >
            {[
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ].map((day) => (
              <option key={day} value={day}>
                {day}
              </option>
            ))}
          </select>
        </div>

        <div className="chart-container">
          {hourlyData.map((val, i) => {
            const isMax = val === maxValue;
            const isMin = val === minValue;

            const scaledHeight = Math.max(
              10,
              Math.round((val / maxValue) * 100)
            );
            const barHeightPercent = animated ? scaledHeight * 1.8 : 5;

            return (
              <div key={i} className="bar-wrapper">
                <div
                  className={`bar ${isMax ? "bar-max" : ""} ${
                    isMin ? "bar-min" : ""
                  }`}
                  style={{ height: `${barHeightPercent}%` }}
                ></div>

                <span className="bar-label">{i}</span>
              </div>
            );
          })}
        </div>

        <div className="prediction-box">
          <h3>Prediction Summary</h3>

          <p>
            🟩 <strong>Busiest hour:</strong> {maxHour}:00 ({maxValue}%)
          </p>
          <p>
            🟦 <strong>Slowest hour:</strong> {minHour}:00 ({minValue}%)
          </p>

          <p className="prediction-text">
            {maxValue > 80
              ? "⚠ High congestion expected. Advance booking recommended."
              : maxValue > 60
              ? "Moderate congestion expected. You may find limited slots."
              : "Low congestion today. Parking availability expected to be good."}
          </p>
        </div>

        <div className="warning-box">
          {maxValue > 85 && (
            <p className="warning">
              ⚠ Peak hour may exceed garage capacity. Expect delays.
            </p>
          )}

          {minValue < 20 && (
            <p className="warning">
              ℹ Lowest hour indicates ideal time for cheapest parking rates.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default PeakHoursPrediction;






