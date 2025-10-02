import React from "react";
import { Link } from "react-router-dom";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Rent the perfect car within minutes</h1>
        <p>Trusted fleet • Transparent pricing • Instant booking</p>

        <div className="hero-buttons">
          <Link to="/cars" className="btn-primary">Find Cars</Link>
          <Link to="/bookings" className="btn-secondary">My Bookings</Link>
        </div>

        <div className="hero-features">
          <p><strong>Free cancellation</strong> Flexible plans</p>
          <p><strong>24/7 Support</strong> Always available</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
