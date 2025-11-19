import React, { useState } from "react";
import { motion } from "framer-motion";

const ParkingHeatMap = () => {
  // Sample 10 parking slots
  const [slots, setSlots] = useState([
    { id: 1, status: "empty" },
    { id: 2, status: "occupied" },
    { id: 3, status: "reserved" },
    { id: 4, status: "empty" },
    { id: 5, status: "occupied" },
    { id: 6, status: "empty" },
    { id: 7, status: "reserved" },
    { id: 8, status: "empty" },
    { id: 9, status: "occupied" },
    { id: 10, status: "empty" },
  ]);

  const getColor = (status) => {
    switch (status) {
      case "occupied":
        return "#ff4d4d"; // Red
      case "reserved":
        return "#ffcc00"; // Yellow
      default:
        return "#4caf50"; // Green
    }
  };

  return (
    <div style={{ width: "100%", padding: "20px" }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
        Parking Heat Map
      </h2>

      {/* Grid Container */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(5, 1fr)",
          gap: "15px",
          maxWidth: "600px",
          margin: "auto",
        }}
      >
        {slots.map((slot) => (
          <motion.div
            key={slot.id}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.3 }}
            style={{
              height: "100px",
              borderRadius: "12px",
              backgroundColor: getColor(slot.status),
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: "bold",
              fontSize: "18px",
              color: "#fff",
              boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
              cursor: "pointer",
            }}
          >
            Slot {slot.id}
            <div style={{ fontSize: "12px", marginLeft: "5px" }}>
              ({slot.status})
            </div>
          </motion.div>
        ))}
      </div>

      {/* Legend */}
      <div
        style={{
          marginTop: "30px",
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          fontSize: "14px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <div
            style={{
              width: "15px",
              height: "15px",
              backgroundColor: "#4caf50",
              borderRadius: "4px",
            }}
          ></div>
          Empty
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <div
            style={{
              width: "15px",
              height: "15px",
              backgroundColor: "#ff4d4d",
              borderRadius: "4px",
            }}
          ></div>
          Occupied
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <div
            style={{
              width: "15px",
              height: "15px",
              backgroundColor: "#ffcc00",
              borderRadius: "4px",
            }}
          ></div>
          Reserved
        </div>
      </div>
    </div>
  );
};

export default ParkingHeatMap;
