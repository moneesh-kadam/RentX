import React from "react";
import { Link } from "react-router-dom";
import hero from "../assets/hero.jpg"; // replace with your hero image

export default function Home(){
  return (
    <section className="hero" style={{backgroundImage:`url(${hero})`}}>
      <div className="container hero-inner">
        <div className="hero-card card">
          <div style={{maxWidth:680}}>
            <div className="h1">Rent the perfect car within minutes</div>
            <div className="subtle" style={{marginBottom:18}}>Trusted fleet • Transparent pricing • Instant booking</div>
            <div className="row">
              <Link to="/cars" className="btn">Find Cars</Link>
              <Link to="/bookings" className="btn ghost">My Bookings</Link>
            </div>
          </div>
          <div className="hero-feat">
            <div className="feat"><b>Free cancellation</b><div className="subtle">Flexible plans</div></div>
            <div className="feat"><b>24/7 Support</b><div className="subtle">Always available</div></div>
          </div>
        </div>
      </div>
    </section>
  );
}
