import React, { useState, useEffect } from "react";
import "./parking.css";

const initialSpots = [
  { id: "A1", status: "empty" },
  { id: "A2", status: "occupied" },
  { id: "A3", status: "reserved" },
  { id: "B1", status: "empty" },
  { id: "B2", status: "empty" },
  { id: "B3", status: "occupied" },
];

const ParkingPage = () => {
  const [spots, setSpots] = useState(initialSpots);
  const [selectedSpot, setSelectedSpot] = useState(null);
  const [startTime, setStartTime] = useState("");
  const [duration, setDuration] = useState(1);

  // Live timer update every minute
  useEffect(() => {
    const timer = setInterval(() => {
      updateSpotStatuses();
    }, 60000);
    return () => clearInterval(timer);
  }, [spots]);

  const updateSpotStatuses = () => {
    const updated = spots.map((spot) => {
      if (spot.endTime) {
        const now = new Date();
        if (now >= new Date(spot.endTime)) {
          return { ...spot, status: "empty", startTime: null, endTime: null };
        }
      }
      return spot;
    });
    setSpots(updated);
  };

  const handleSpotClick = (spot) => {
    if (spot.status === "occupied") return;
    setSelectedSpot(spot);
  };

  const handleBooking = () => {
    if (!startTime) {
      alert("Please select a start time");
      return;
    }

    const start = new Date(startTime);
    const end = new Date(start.getTime() + duration * 60 * 60 * 1000);

    const updated = spots.map((s) =>
      s.id === selectedSpot.id
        ? {
            ...s,
            status: "occupied",
            startTime: start.toISOString(),
            endTime: end.toISOString(),
          }
        : s
    );

    setSpots(updated);
    setSelectedSpot(null);
  };

  // Calculate "remaining time"
  const getRemaining = (spot) => {
    if (!spot.endTime) return "";
    const now = new Date();
    const end = new Date(spot.endTime);
    const diff = end - now;

    if (diff <= 0) return "Free soon";

    const mins = Math.floor(diff / 60000);
    const hrs = Math.floor(mins / 60);
    const remMins = mins % 60;

    return `${hrs}h ${remMins}m remaining`;
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Parking Spot Map (Kolkata)</h2>

      {/* Parking Grid */}
      <div className="parking-grid">
        {spots.map((spot) => (
          <div
            key={spot.id}
            className={`spot ${spot.status}`}
            onClick={() => handleSpotClick(spot)}
          >
            <b>{spot.id}</b>
            <br />
            <small>{spot.status.toUpperCase()}</small>
            {spot.status === "occupied" && (
              <div className="remaining">{getRemaining(spot)}</div>
            )}
          </div>
        ))}
      </div>

      {/* Booking POPUP */}
      {selectedSpot && (
        <div className="modal-bg">
          <div className="modal">
            <h3>Book Spot {selectedSpot.id}</h3>

            <label>Start Time:</label>
            <input
              type="datetime-local"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
            />

            <label>Select Duration (hours):</label>
            <select value={duration} onChange={(e) => setDuration(Number(e.target.value))}>
              <option value={1}>1 Hour</option>
              <option value={2}>2 Hours</option>
              <option value={3}>3 Hours</option>
              <option value={4}>4 Hours</option>
            </select>

            <button onClick={handleBooking}>Confirm Booking</button>
            <button onClick={() => setSelectedSpot(null)}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ParkingPage;
