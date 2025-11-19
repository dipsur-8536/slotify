import React, { useState } from "react";
import "./Booking.css";

const BookingPage = () => {
  const [bookingData, setBookingData] = useState({
    name: "",
    vehicleNumber: "",
    date: "",
    time: "",
    duration: 1,
  });

  const [showConfirmation, setShowConfirmation] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const parkingSpot = {
    name: "Downtown Plaza Garage",
    address: "123 Main St, City Center",
    price: 3.5,
    distance: "0.2 miles",
    availability: "Available",
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBookingData((prev) => ({ ...prev, [name]: value }));
  };

  const calculateTotal = () => {
    return (parkingSpot.price * bookingData.duration).toFixed(2);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setShowConfirmation(true);
    }, 1000);
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="booking-bg-full">
      <div className="booking-page">

        <h1 className="main-title">Book Your Parking Spot</h1>
        <p className="sub-title">Enter your details and confirm your reservation</p>

        <div className="booking-grid">

          {/* LEFT SECTION */}
          <div className="left-section">

            {/* Parking Card */}
            <div className="card">
              <h2>{parkingSpot.name}</h2>
              <p className="address"><span>📍</span>{parkingSpot.address}</p>

              <div className="info-grid">
                <div><label>Price/hr</label><p>${parkingSpot.price}</p></div>
                <div><label>Distance</label><p>{parkingSpot.distance}</p></div>
                <div><label>Status</label><p>{parkingSpot.availability}</p></div>
              </div>

              <div className="map-box">
                <h3>Location Map</h3>
              </div>

              <iframe
                title="google-map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.1161000822!2d72.74109745000001!3d19.0821978!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306b0a2b5f%3A0x80778e8d5bbfbb27!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000"
                style={{ width: "100%", height: "250px", border: "0", borderRadius: "10px" }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>

            {/* Booking Form */}
            <div className="card">
              <h2>Booking Details</h2>

              <form onSubmit={handleSubmit} className="form-grid">

                <div>
                  <label>Full Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={bookingData.name}
                    onChange={handleInputChange}
                  />
                </div>

                <div>
                  <label>Vehicle Number</label>
                  <input
                    type="text"
                    name="vehicleNumber"
                    required
                    value={bookingData.vehicleNumber}
                    onChange={handleInputChange}
                  />
                </div>

                <div>
                  <label>Date</label>
                  <input
                    type="date"
                    name="date"
                    min={today}
                    required
                    value={bookingData.date}
                    onChange={handleInputChange}
                  />
                </div>

                <div>
                  <label>Time</label>
                  <input
                    type="time"
                    name="time"
                    required
                    value={bookingData.time}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="full-row">
                  <label>Duration (hours)</label>
                  <select
                    name="duration"
                    value={bookingData.duration}
                    onChange={handleInputChange}
                  >
                    {[...Array(12)].map((_, i) => (
                      <option key={i + 1} value={i + 1}>
                        {i + 1} hour{i + 1 > 1 ? "s" : ""}
                      </option>
                    ))}
                  </select>
                </div>

                <button className="button-primary" type="submit" disabled={isLoading}>
                  {isLoading ? "Processing..." : "Confirm Booking"}
                </button>
              </form>
            </div>
          </div>

          {/* RIGHT SECTION */}
          <div className="card summary-card">
            <h2>Price Summary</h2>

            <div className="summary-row">
              <span>Parking Spot</span>
              <span>{parkingSpot.name}</span>
            </div>

            <div className="summary-row">
              <span>Price Per Hour</span>
              <span>${parkingSpot.price}</span>
            </div>

            <div className="summary-row">
              <span>Duration</span>
              <span>{bookingData.duration} hours</span>
            </div>

            <div className="summary-total">
              <span>Total</span>
              <span>${calculateTotal()}</span>
            </div>

            <div className="extra-info">
              <p>✔ Free cancellation within 1 hour</p>
              <p>✔ 24/7 customer support</p>
            </div>
          </div>
        </div>

        {/* CONFIRMATION MODAL */}
        {showConfirmation && (
          <div className="modal-overlay">
            <div className="modal-box">
              <div className="success-checkmark">✔</div>
              <h3>Booking Confirmed!</h3>
              <p>Your parking spot has been reserved.</p>

              <div className="summary-row">
                <span>Spot:</span>
                <span>{parkingSpot.name}</span>
              </div>

              <div className="summary-row">
                <span>Total:</span>
                <span>${calculateTotal()}</span>
              </div>

              <button className="close-btn" onClick={() => setShowConfirmation(false)}>
                Close
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default BookingPage;
