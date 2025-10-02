import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { storage } from "../utils/storage";
import "./Navbar.css";

export default function Navbar() {
  const session = storage.getSession();
  const navigate = useNavigate();

  const handleLogout = () => {
    storage.logout();
    navigate("/");
  };

  return (
    <header className="nav-wrap">
      <div className="container space-between" style={{ padding: "14px 20px" }}>
        {/* Brand / Logo */}
        <Link to="/" className="brand">
         RentX
        </Link>

        {/* Navbar Links */}
        <nav className="nav-links">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/about" className="nav-link">About</Link>
          <Link to="/contact" className="nav-link">Contact</Link>
          <Link to="/cars" className="nav-link">Cars</Link>
          <Link to="/bookings" className="nav-link">My Bookings</Link>

          {/* Show Login/Register if NOT logged in */}
          {!session && (
            <>
              <Link
                to="/login"
                className="btn ghost"
                style={{ padding: "8px 12px" }}
              >
                Login
              </Link>
              <Link
                to="/register"
                className="btn"
                style={{ padding: "8px 12px" }}
              >
                Register
              </Link>
            </>
          )}

          {/* Show User + Logout if logged in */}
          {session && (
            <>
              <div className="user-chip">
                <div className="user-name">{session.name ?? session.email}</div>
              </div>
              <button
                className="btn ghost"
                onClick={handleLogout}
                style={{ padding: "8px 12px" }}
              >
                Logout
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
