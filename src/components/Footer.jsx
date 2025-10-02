import React from "react";
import "./Footer.css"; // optional css file

export default function Footer() {
  return (
    <footer className="footer">
      <p>© 2025 Car Rental. All Rights Reserved.</p>
      <p>
        <a href="/about">About</a> | <a href="/contact">Contact</a>
      </p>
    </footer>
  );
}
