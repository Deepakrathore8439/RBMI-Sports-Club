import React from 'react';
import './Navbar.css';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          SportPro <i className="fas fa-running"></i>
        </Link>
        
        <ul className="nav-menu">
          <li className="nav-item">
            <Link to="/" className="nav-links">Home</Link>
          </li>
          <li className="nav-item">
            <Link to="/teams" className="nav-links">Team</Link>
          </li>
          <li className="nav-item">
            <Link to="/players" className="nav-links">Players</Link>
          </li>
          <li className="nav-item">
            <Link to="/matches" className="nav-links">Matches</Link>
          </li>
          <li className="nav-item">
            <Link to="/stats" className="nav-links">Statistics</Link>
          </li>
          

          <li className="nav-item">
            <Link to="/register" className="nav-links nav-btn">Login</Link>
          </li>

          <li className="nav-item">
            <Link to="/login" className="nav-links nav-btn">Register</Link>
          </li>

          
          


        </ul>
      </div>
    </nav>
  );
};

export default Navbar;




