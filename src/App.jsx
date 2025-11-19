import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

import MainLayout from "./layouts/MainLayout";
import HomePage from "./pages/HomePage";

import BookingPage from "./pages/BookingPage";
import ProfilePage from "./pages/ProfilePage";

import ParkingMap from "./pages/ParkingMap";  
import LocationSlots from "./pages/LocationSlots";
import ParkingPage from "./pages/ParkingPage";  // ✅ Correct import

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import PeakHoursPrediction from "./pages/PeakHoursPrediction";


function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [selectedArea, setSelectedArea] = useState(null); // ✅ FIXED

  const handleLogout = () => {
    localStorage.clear();
    setCurrentPage("home");
  };

  const pageTransition = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 },
    transition: { duration: 0.3 },
  };

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage />;

   

      case "booking":
        return <BookingPage />;

      case "peak":
        return <PeakHoursPrediction />;

      case "profile":
        return <ProfilePage />;

      case "parking":   // ✅ FIXED
        return (
          <ParkingMap
            onNavigateToSlots={(areaId) => {
              setSelectedArea(areaId);
              setCurrentPage("slots");
            }}
          />
        );

      case "slots":   // ✅ FIXED
        return (
          <LocationSlots
            areaId={selectedArea}
            onBack={() => setCurrentPage("parking")}
          />
        );

      case "parkingPage":   // Optional direct page
        return <ParkingPage />;

      default:
        return <HomePage />;
    }
  };

  return (
    <Router>
      <AnimatePresence mode="wait">
        <Routes>
          {/* Login and Signup Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Main App Layout */}
          <Route
            path="/*"
            element={
              <MainLayout
                onNavigate={setCurrentPage}
                currentPage={currentPage}
                onLogout={handleLogout}
              >
                <motion.div
                  key={currentPage}
                  initial={pageTransition.initial}
                  animate={pageTransition.animate}
                  exit={pageTransition.exit}
                  transition={pageTransition.transition}
                >
                  {renderPage()}
                </motion.div>
              </MainLayout>
            }
          />
        </Routes>
      </AnimatePresence>
    </Router>
  );
}

export default App;
