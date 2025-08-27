import React from 'react';
import './Styles/MainContent.css';

const MainContent = () => {
  return (
    <main className="main-container">
      <section className="hero-section">
        <div className="hero-content">
          <h1>Sport Management System</h1>
          <p>Comprehensive solution for managing teams, players, matches, and statistics</p>
          <button className="cta-button"> <a href="./Login">Get Started</a></button>
          
        </div>
      </section>
      
      <section className="features-section">
        <h2>Key Features</h2>
        <div className="features-grid">
          <div className="feature-card">
            <i className="fas fa-users"></i>
            <h3>Team Management</h3>
            <p>Manage all your teams in one place with detailed player rosters and staff information.</p>
          </div>
          <div className="feature-card">
            <i className="fas fa-calendar-alt"></i>
            <h3>Match Scheduling</h3>
            <p>Create and manage match schedules with automatic notifications for players and staff.</p>
          </div>
          <div className="feature-card">
            <i className="fas fa-chart-line"></i>
            <h3>Performance Analytics</h3>
            <p>Track player and team performance with detailed statistics and visual reports.</p>
          </div>
        </div>
      </section>
      
      <section className="stats-section">
        <div className="stat-item">
          <h3>500+</h3>
          <p>Teams Managed</p>
        </div>
        <div className="stat-item">
          <h3>10,000+</h3>
          <p>Players Registered</p>
        </div>
        <div className="stat-item">
          <h3>50+</h3>
          <p>Sports Supported</p>
        </div>
      </section>
    </main>
  );
};

export default MainContent;