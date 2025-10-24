import React from 'react'
import { Link } from 'react-router';


const Navbar = ({username, onLogout }) => {
  return (
    <nav className="navbar">
          <div className="logo">  {username}   </div>
          
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/skills">Skills</Link></li>
        <li><Link to="/projects">Projects</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        <li><Link to="/admin">Admin</Link></li>
      </ul>
      <div className="nav-buttons">
          <button className="logout-btn" onClick={onLogout}>
            Logout
          </button>
        </div>
    </nav>
  );
};


export default Navbar
