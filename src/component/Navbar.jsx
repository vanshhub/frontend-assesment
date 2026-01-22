import { useState } from "react";
import "../style/navbar.css";
import logo from "../assets/images/Group.png";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="nav-container">

        {/* LEFT */}
        <div className="nav-left">
          <img src={logo} alt="Golio Logo" className="logo" />
          <span className="brand">Golio</span>
        </div>

        {/* CENTER LINKS */}
        <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
          <a href="#" className="active">Home</a>
          <a href="#">Portfolio</a>
          <a href="#">Services</a>
          <a href="#">Testimonial</a>
          <a href="#">Pricing Plan</a>
          <a href="#">FAQs</a>
        </nav>

        {/* RIGHT BUTTONS */}
        <div className="nav-actions">
          <button className="btn-light">Contact</button>
          <button className="nav-btn-primary">Request A Quote</button>
        </div>

        {/* HAMBURGER */}
        <div
          className={`hamburger ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

      </div>
    </header>
  );
};

export default Navbar;
