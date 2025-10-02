import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { cars } from "../data/cars";
import { storage } from "../utils/storage";
import "./Cars.css";

export default function Cars() {
  const navigate = useNavigate();
  const session = storage.getSession();

  // booking form states
  const [pickup, setPickup] = useState("");
  const [dropoff, setDropoff] = useState("");
  const [location, setLocation] = useState("");

  const calcDays = () => {
    if (!pickup || !dropoff) return 0;
    const start = new Date(pickup);
    const end = new Date(dropoff);
    const diff = (end - start) / (1000 * 60 * 60 * 24);
    return diff > 0 ? diff : 0;
  };

  const handleBook = (car) => {
    if (!session) {
      alert("Please login to book a car.");
      navigate("/login");
      return;
    }
    if (!pickup || !dropoff || !location) {
      alert("Please select pickup, dropoff and location.");
      return;
    }

    const days = calcDays();
    if (days <= 0) {
      alert("Dropoff date must be after pickup date.");
      return;
    }

    storage.createBooking({
      userId: session.id,
      carId: car.id,
      carName: car.name,
      pickup,
      dropoff,
      days,
      total: car.pricePerDay * days,
      location,
    });

    alert(`Booking confirmed for ${car.name}`);
    navigate("/bookings");
  };

  return (
    <div className="container" style={{ paddingTop: 28 }}>
      <div className="h2">Available Cars</div>

      {/* ✅ booking form */}
      <div className="card booking-panel">
        <div className="form-grid">
          <input
            type="date"
            className="input"
            value={pickup}
            onChange={(e) => setPickup(e.target.value)}
          />
          <input
            type="date"
            className="input"
            value={dropoff}
            onChange={(e) => setDropoff(e.target.value)}
          />
          <input
            type="text"
            className="input"
            placeholder="Pickup Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </div>
      </div>

      {/* ✅ car grid */}
      <div className="cars-grid">
        {cars.map((car) => (
          <div key={car.id} className="car-card">
            <div className="card-img-wrap">
              <img src={car.image} alt={car.name} />
              <div className="price-chip">₹{car.pricePerDay}/day</div>
            </div>
            <div style={{ padding: "14px" }}>
              <h3 style={{ marginBottom: "6px" }}>{car.name}</h3>
              <p className="subtle">
                {car.type} • {car.transmission} • {car.seats} seats
              </p>
              <div className="row" style={{ marginTop: 12 }}>
                <button className="btn" onClick={() => handleBook(car)}>
                  Book
                </button>
                <Link to={`/cars/${car.id}`} className="btn ghost">
                  Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
