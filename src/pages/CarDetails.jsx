import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { cars } from "../data/cars.js";
import { storage } from "../utils/storage";
import "./CarDetails.css";

export default function CarDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const car = cars.find((c) => c.id === id);
  const session = storage.getSession();

  // booking form state
  const [pickup, setPickup] = useState("");
  const [dropoff, setDropoff] = useState("");
  const [location, setLocation] = useState("");

  if (!car) return <div className="container">Car not found</div>;

  const calcDays = () => {
    if (!pickup || !dropoff) return 0;
    const start = new Date(pickup);
    const end = new Date(dropoff);
    const diff = (end - start) / (1000 * 60 * 60 * 24);
    return diff > 0 ? diff : 0;
  };

  const handleBook = () => {
    if (!session) {
      alert("Please login to book a car.");
      navigate("/login");
      return;
    }
    if (!pickup || !dropoff || !location) {
      alert("Please fill pickup, dropoff and location.");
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
    <div className="container car-details">
      <img src={car.image} alt={car.name} className="details-img" />
      <div className="details-info">
        <h2>{car.name}</h2>
        <p><strong>Type:</strong> {car.type}</p>
        <p><strong>Seats:</strong> {car.seats}</p>
        <p><strong>Transmission:</strong> {car.transmission}</p>
        <p className="price">₹{car.pricePerDay}/day</p>

        {/* ✅ Booking form */}
        <div className="booking-form">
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

        <button className="btn" onClick={handleBook}>Book Now</button>
        <button className="btn ghost" onClick={() => navigate("/cars")}>
          Back to Cars
        </button>
      </div>
    </div>
  );
}
