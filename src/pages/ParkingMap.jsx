import React from "react";

const ParkingMap = ({ onNavigateToSlots }) => {
  const areas = [
    { id: 1, name: "Kolkata Airport (Gate 2)" },
    { id: 2, name: "Salt Lake Sector 5 (RDB Boulevard)" },
    { id: 3, name: "Howrah Railway Station Parking" },
    { id: 4, name: "Esplanade Bus Depot Parking" },
    { id: 5, name: "Park Street Near Allen Park" },
  ];

  return (
    <div style={{ padding: 20 }}>
      <h1 style={{ marginBottom: 20 }}>Select Parking Area</h1>

      {areas.map((area) => (
        <div
          key={area.id}
          style={{
            padding: 15,
            margin: "12px 0",
            border: "1px solid #ccc",
            borderRadius: 8,
            cursor: "pointer",
            background: "#f8f9fa",
          }}
          onClick={() => onNavigateToSlots(area.id)}
        >
          🚗 <strong>{area.name}</strong>
        </div>
      ))}
    </div>
  );
};

export default ParkingMap;