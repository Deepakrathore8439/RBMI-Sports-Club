
import React, { useState } from 'react';
import './Styles/Nav.css';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <>
      <nav className="navbar">
        <div className="navbar-container">
          <Link to="/" className="navbar-logo">
            SportsClub <i className="fas fa-running"></i>
          </Link>

          {/* Hamburger menu button */}
          <div className="menu-icon" onClick={toggleSidebar}>
            <div className={`bar1 ${sidebarOpen ? 'change' : ''}`}></div>
            <div className={`bar2 ${sidebarOpen ? 'change' : ''}`}></div>
            <div className={`bar3 ${sidebarOpen ? 'change' : ''}`}></div>
          </div>

          {/* Main nav menu */}
          <ul className="nav-menu">
            <li className="nav-item">
              <Link to="/" className="nav-links">Home</Link>
            </li>
            <li className="nav-item">
              <Link to="/about" className="nav-links">About</Link>
            </li>
            <li className="nav-item">
              <Link to="/sport" className="nav-links">Sports</Link>
            </li>
            <li className="nav-item">
              <Link to="/events" className="nav-links">Events</Link>
            </li>
            <li className="nav-item">
              <Link to="/teams" className="nav-links">Team</Link>
            </li>
            <li className="nav-item">
              <Link to="/services" className="nav-links">Services</Link>
            </li>
{/* 
          <li className="nav-item">
            <Link to="/dashcoach" className="nav-links">dashcoach</Link>           </li>
         <li className="nav-item">
            <Link to="/dashplayer" className="nav-links">Dashplayer</Link>
          </li>
          <li className="nav-item">
           <Link to="/dashadmin" className="nav-links">Dashadmin</Link>
        </li>  */}




          </ul>

          <div className="nav-btns">
            <button className="nav-btn"><Link to="/login" className="nav-links nav-btn">Login</Link></button>
            <button className="nav-btn"><Link to="/register" className="nav-links nav-btn">Register</Link></button>
          </div>
        </div>
      </nav>

      {/* Sidebar */}
      <div className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-content">
          <ul className="sidebar-menu">
            <li className="sidebar-item">
              <Link to="/" className="sidebar-links" onClick={toggleSidebar}>Home</Link>
            </li>
            <li className="sidebar-item">
              <Link to="/about" className="sidebar-links" onClick={toggleSidebar}>About</Link>
            </li>
            <li className="sidebar-item">
              <Link to="/sport" className="sidebar-links" onClick={toggleSidebar}>Sports</Link>
            </li>
            <li className="sidebar-item">
              <Link to="/events" className="sidebar-links" onClick={toggleSidebar}>Events</Link>
            </li>
            <li className="sidebar-item">
              <Link to="/teams" className="sidebar-links" onClick={toggleSidebar}>Team</Link>
            </li>
            <li className="sidebar-item">
              <Link to="/services" className="sidebar-links" onClick={toggleSidebar}>Services</Link>
            </li>
            <li className="sidebar-item">
              <Link to="/login" className="sidebar-links" onClick={toggleSidebar}>Login</Link>
            </li>
            <li className="sidebar-item">
              <Link to="/register" className="sidebar-links" onClick={toggleSidebar}>Register</Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Overlay when sidebar is open */}
      {sidebarOpen && <div className="sidebar-overlay" onClick={toggleSidebar}></div>}
    </>
  );
};

export default Navbar;


