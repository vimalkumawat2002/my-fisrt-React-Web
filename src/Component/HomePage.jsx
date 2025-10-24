import React from "react";
import { useTheme } from "../Context/ThemeContext";

const HomePage = ({ username, onLogout }) => {
  const { theme} = useTheme();

  return (
    <div className={`home-wrapper ${theme}`}>
      {/* Navbar */}
      <header className="navbar">
        <div className="logo">PORTFOLIO</div>
        <nav className="nav-links">
          <a href="www.google.com">Home</a>
          <a href="www.google.com">About</a>
          <a href="www.google.com">Services</a>
          <a href="www.google.com">Portfolio</a>
          <a href="www.google.com">Contact</a>
        </nav>
        <div className="nav-buttons">
          {/* <button className="theme-btn" onClick={toggleTheme}>
            {theme === "dark" ? "🌞 Light Mode" : "🌙 Dark Mode"}
          </button> */}
          <button className="logout-btn" onClick={onLogout}>
            Logout
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <p>GET EVERY SINGLE SOLUTION.</p>
        <h1>
          I'm Designer <br /> {username}
        </h1>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, eiusmod
          tempor incididunt ut labore et dolore magna aliqua. Quis ipsum
          suspendisse.
        </p>
        <img
          src="https://img.freepik.com/free-photo/youn-g-bearded-man-working-laptop-bar_1303-19972.jpg?semt=ais_hybrid&w=740&q=80"
          alt={username}
          className="hero-img"
        />
        <div className="hero-buttons">
          <button className="btn-learn">Learn More</button>
          <button className="btn-hire">Hire Me</button>
        </div>
      </section>

      {/* Content Section */}
      <section className="content">
        
        
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 {username}'s Portfolio. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default HomePage;
