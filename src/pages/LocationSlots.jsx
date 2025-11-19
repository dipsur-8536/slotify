import React, { useState } from "react";

const generateSlots = () => {
  const slots = [];

  for (let i = 1; i <= 24; i++) {
    const statusTypes = ["empty", "occupied", "reserved"];
    const status = statusTypes[Math.floor(Math.random() * 3)];

    const bookedAt =
      status === "occupied"
        ? new Date(Date.now() - Math.random() * 60 * 60 * 1000)
        : null;

    const freeAt =
      status === "occupied"
        ? new Date(
            bookedAt.getTime() + (1 + Math.random() * 2) * 60 * 60 * 1000
          )
        : null;

    slots.push({
      id: i,
      status,
      bookedAt,
      freeAt,
    });
  }

  return slots;
};

const LocationSlots = ({ areaId, onBack }) => {
  const [slots] = useState(generateSlots());

  const getColor = (status) => {
    if (status === "empty") return "#4caf50";
    if (status === "occupied") return "#f44336";
    if (status === "reserved") return "#ff9800";
  };

  const formatTime = (time) => {
    if (!time) return "--";
    return new Date(time).toLocaleTimeString();
  };

  return (
    <div style={{ padding: 20 }}>
      <button
        onClick={onBack}
        style={{
          padding: "8px 16px",
          marginBottom: 20,
          background: "#333",
          color: "#fff",
          borderRadius: 6,
        }}
      >
        ⬅ Back
      </button>

      <h2>Parking Slots for Area #{areaId}</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 15,
          marginTop: 20,
        }}
      >
        {slots.map((slot) => (
          <div
            key={slot.id}
            style={{
              padding: 15,
              background: getColor(slot.status),
              color: "white",
              borderRadius: 8,
              fontWeight: "bold",
            }}
          >
            Slot {slot.id}
            <br />
            Status: {slot.status}
            <br />
            Booked: {slot.bookedAt ? formatTime(slot.bookedAt) : "--"}
            <br />
            Free At: {slot.freeAt ? formatTime(slot.freeAt) : "--"}
          </div>
        ))}
      </div>
    </div>
  );
};

export default LocationSlots;