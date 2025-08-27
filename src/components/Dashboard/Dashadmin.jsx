// src/App.js
import React, { useState } from 'react';
import './Dashadmin.css';

const SportsManagementDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [teams] = useState([
    { id: 1, name: 'Lakers', sport: 'Basketball', players: 15, wins: 42, losses: 30 },
    { id: 2, name: 'Yankees', sport: 'Baseball', players: 28, wins: 85, losses: 45 },
    { id: 3, name: 'Patriots', sport: 'Football', players: 53, wins: 11, losses: 5 },
    { id: 4, name: 'Blackhawks', sport: 'Hockey', players: 23, wins: 35, losses: 28 },
  ]);
  
  const [players] = useState([
    { id: 1, name: 'LeBron James', team: 'Lakers', position: 'Forward', age: 38, status: 'Active' },
    { id: 2, name: 'Aaron Judge', team: 'Yankees', position: 'Outfielder', age: 30, status: 'Active' },
    { id: 3, name: 'Tom Brady', team: 'Patriots', position: 'Quarterback', age: 45, status: 'Retired' },
    { id: 4, name: 'Patrick Kane', team: 'Blackhawks', position: 'Right Wing', age: 34, status: 'Active' },
    { id: 5, name: 'Stephen Curry', team: 'Warriors', position: 'Guard', age: 35, status: 'Active' },
  ]);
  
  const [matches] = useState([
    { id: 1, teamA: 'Lakers', teamB: 'Warriors', date: '2023-05-15', venue: 'Staples Center', status: 'Completed' },
    { id: 2, teamA: 'Yankees', teamB: 'Red Sox', date: '2023-05-18', venue: 'Yankee Stadium', status: 'Upcoming' },
    { id: 3, teamA: 'Patriots', teamB: 'Jets', date: '2023-05-20', venue: 'Gillette Stadium', status: 'Scheduled' },
    { id: 4, teamA: 'Blackhawks', teamB: 'Red Wings', date: '2023-05-22', venue: 'United Center', status: 'Scheduled' },
  ]);
  
  const [notifications] = useState([
    { id: 1, title: 'New Registration', message: '3 new players registered', time: '2 hours ago', read: false },
    { id: 2, title: 'Schedule Change', message: 'Lakers vs Warriors rescheduled', time: '5 hours ago', read: true },
    { id: 3, title: 'Maintenance', message: 'System maintenance tonight at 11 PM', time: '1 day ago', read: true },
  ]);

  return (
    <div className="admin-dashboard-container">
      {/* Sidebar */}
      <div className="admin-sidebar">
        <div className="admin-logo">
          <i className="fas fa-trophy admin-logo-icon"></i>
          <span className="admin-logo-text">SportAdmin</span>
        </div>
        
        <ul className="admin-nav-links">
          <li 
            className={`admin-nav-item ${activeTab === 'dashboard' ? 'admin-nav-active' : ''}`} 
            onClick={() => setActiveTab('dashboard')}
          >
            <i className="fas fa-home admin-nav-icon"></i>
            <span className="admin-nav-text">Dashboard</span>
          </li>
          <li 
            className={`admin-nav-item ${activeTab === 'teams' ? 'admin-nav-active' : ''}`} 
            onClick={() => setActiveTab('teams')}
          >
            <i className="fas fa-users admin-nav-icon"></i>
            <span className="admin-nav-text">Teams</span>
          </li>
          <li 
            className={`admin-nav-item ${activeTab === 'players' ? 'admin-nav-active' : ''}`} 
            onClick={() => setActiveTab('players')}
          >
            <i className="fas fa-user admin-nav-icon"></i>
            <span className="admin-nav-text">Players</span>
          </li>
          <li 
            className={`admin-nav-item ${activeTab === 'matches' ? 'admin-nav-active' : ''}`} 
            onClick={() => setActiveTab('matches')}
          >
            <i className="fas fa-calendar-alt admin-nav-icon"></i>
            <span className="admin-nav-text">Matches</span>
          </li>
          <li 
            className={`admin-nav-item ${activeTab === 'analytics' ? 'admin-nav-active' : ''}`} 
            onClick={() => setActiveTab('analytics')}
          >
            <i className="fas fa-chart-line admin-nav-icon"></i>
            <span className="admin-nav-text">Analytics</span>
          </li>
          <li 
            className={`admin-nav-item ${activeTab === 'settings' ? 'admin-nav-active' : ''}`} 
            onClick={() => setActiveTab('settings')}
          >
            <i className="fas fa-cog admin-nav-icon"></i>
            <span className="admin-nav-text">Settings</span>
          </li>
        </ul>
        
        <div className="admin-user-info">
          <div className="admin-user-avatar">
            <i className="fas fa-user-circle admin-avatar-icon"></i>
          </div>
          <div className="admin-user-details">
            <span className="admin-user-name">Admin User</span>
            <span className="admin-user-role">Administrator</span>
          </div>
        </div>
      </div>
      
      {/* Main Content */}
      <div className="admin-main-content">
        {/* Header */}
        <div className="admin-header">
          <div className="admin-search-bar">
            <i className="fas fa-search admin-search-icon"></i>
            <input 
              type="text" 
              className="admin-search-input" 
              placeholder="Search players, teams, matches..." 
            />
          </div>
          
          <div className="admin-header-actions">
            <div className="admin-notification">
              <i className="fas fa-bell admin-notification-icon"></i>
              <span className="admin-notification-badge">3</span>
            </div>
            <div className="admin-user-profile">
              <i className="fas fa-user-circle admin-profile-icon"></i>
              <span className="admin-profile-name">Admin User</span>
              <i className="fas fa-caret-down admin-dropdown-icon"></i>
            </div>
          </div>
        </div>
        
        {/* Dashboard Content */}
        <div className="admin-content">
          {activeTab === 'dashboard' && (
            <div className="admin-dashboard-content">
              <div className="admin-stats-row">
                <div className="admin-stat-card">
                  <div className="admin-stat-icon" style={{ backgroundColor: '#4CAF50' }}>
                    <i className="fas fa-users admin-stat-icon-content"></i>
                  </div>
                  <div className="admin-stat-info">
                    <h3 className="admin-stat-title">Teams</h3>
                    <p className="admin-stat-value">24 Active Teams</p>
                  </div>
                </div>
                
                <div className="admin-stat-card">
                  <div className="admin-stat-icon" style={{ backgroundColor: '#2196F3' }}>
                    <i className="fas fa-user admin-stat-icon-content"></i>
                  </div>
                  <div className="admin-stat-info">
                    <h3 className="admin-stat-title">Players</h3>
                    <p className="admin-stat-value">342 Registered</p>
                  </div>
                </div>
                
                <div className="admin-stat-card">
                  <div className="admin-stat-icon" style={{ backgroundColor: '#FF9800' }}>
                    <i className="fas fa-calendar admin-stat-icon-content"></i>
                  </div>
                  <div className="admin-stat-info">
                    <h3 className="admin-stat-title">Matches</h3>
                    <p className="admin-stat-value">18 Scheduled</p>
                  </div>
                </div>
                
                <div className="admin-stat-card">
                  <div className="admin-stat-icon" style={{ backgroundColor: '#E91E63' }}>
                    <i className="fas fa-trophy admin-stat-icon-content"></i>
                  </div>
                  <div className="admin-stat-info">
                    <h3 className="admin-stat-title">Tournaments</h3>
                    <p className="admin-stat-value">6 Active</p>
                  </div>
                </div>
              </div>
              
              <div className="admin-charts-row">
                <div className="admin-chart-card">
                  <h3 className="admin-chart-title">Team Performance</h3>
                  <div className="admin-chart-placeholder">
                    <div className="admin-chart-bar" style={{ height: '80%', backgroundColor: '#4CAF50' }}></div>
                    <div className="admin-chart-bar" style={{ height: '60%', backgroundColor: '#2196F3' }}></div>
                    <div className="admin-chart-bar" style={{ height: '75%', backgroundColor: '#FF9800' }}></div>
                    <div className="admin-chart-bar" style={{ height: '90%', backgroundColor: '#E91E63' }}></div>
                  </div>
                </div>
                
                <div className="admin-chart-card">
                  <h3 className="admin-chart-title">Player Registrations</h3>
                  <div className="admin-chart-placeholder">
                    <div className="admin-line-chart">
                      <div className="admin-chart-point" style={{ left: '10%', bottom: '20%' }}></div>
                      <div className="admin-chart-point" style={{ left: '30%', bottom: '40%' }}></div>
                      <div className="admin-chart-point" style={{ left: '50%', bottom: '60%' }}></div>
                      <div className="admin-chart-point" style={{ left: '70%', bottom: '80%' }}></div>
                      <div className="admin-chart-point" style={{ left: '90%', bottom: '75%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="admin-tables-row">
                <div className="admin-table-card">
                  <h3 className="admin-table-title">Recent Matches</h3>
                  <div className="admin-table-container">
                    <table className="admin-data-table">
                      <thead>
                        <tr>
                          <th className="admin-table-header">Match</th>
                          <th className="admin-table-header">Date</th>
                          <th className="admin-table-header">Venue</th>
                          <th className="admin-table-header">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {matches.map(match => (
                          <tr key={match.id} className="admin-table-row">
                            <td className="admin-table-cell">{match.teamA} vs {match.teamB}</td>
                            <td className="admin-table-cell">{match.date}</td>
                            <td className="admin-table-cell">{match.venue}</td>
                            <td className="admin-table-cell">
                              <span className={`admin-status admin-status-${match.status.toLowerCase()}`}>
                                {match.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                
                <div className="admin-table-card">
                  <h3 className="admin-table-title">Notifications</h3>
                  <div className="admin-notifications-list">
                    {notifications.map(notification => (
                      <div 
                        key={notification.id} 
                        className={`admin-notification-item ${notification.read ? 'admin-notification-read' : 'admin-notification-unread'}`}
                      >
                        <div className="admin-notification-icon">
                          <i className="fas fa-bell admin-notification-bell"></i>
                        </div>
                        <div className="admin-notification-content">
                          <h4 className="admin-notification-title">{notification.title}</h4>
                          <p className="admin-notification-message">{notification.message}</p>
                          <span className="admin-notification-time">{notification.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
          
          {activeTab === 'teams' && (
            <div className="admin-teams-content">
              <div className="admin-section-header">
                <h2 className="admin-section-title">Team Management</h2>
                <button className="admin-button admin-button-primary">
                  <i className="fas fa-plus admin-button-icon"></i> Add Team
                </button>
              </div>
              
              <div className="admin-teams-grid">
                {teams.map(team => (
                  <div key={team.id} className="admin-team-card">
                    <div className="admin-team-header">
                      <div className="admin-team-logo">
                        <i className="fas fa-users admin-team-icon"></i>
                      </div>
                      <h3 className="admin-team-name">{team.name}</h3>
                      <span className="admin-team-sport">{team.sport}</span>
                    </div>
                    
                    <div className="admin-team-stats">
                      <div className="admin-team-stat">
                        <span className="admin-team-stat-label">Players</span>
                        <strong className="admin-team-stat-value">{team.players}</strong>
                      </div>
                      <div className="admin-team-stat">
                        <span className="admin-team-stat-label">Record</span>
                        <strong className="admin-team-stat-value">{team.wins}-{team.losses}</strong>
                      </div>
                    </div>
                    
                    <div className="admin-team-actions">
                      <button className="admin-button admin-button-secondary">
                        <i className="fas fa-eye admin-action-icon"></i> View
                      </button>
                      <button className="admin-button admin-button-secondary">
                        <i className="fas fa-edit admin-action-icon"></i> Edit
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {activeTab === 'players' && (
            <div className="admin-players-content">
              <div className="admin-section-header">
                <h2 className="admin-section-title">Player Management</h2>
                <button className="admin-button admin-button-primary">
                  <i className="fas fa-plus admin-button-icon"></i> Add Player
                </button>
              </div>
              
              <div className="admin-table-container">
                <table className="admin-data-table">
                  <thead>
                    <tr>
                      <th className="admin-table-header">Player</th>
                      <th className="admin-table-header">Team</th>
                      <th className="admin-table-header">Position</th>
                      <th className="admin-table-header">Age</th>
                      <th className="admin-table-header">Status</th>
                      <th className="admin-table-header">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {players.map(player => (
                      <tr key={player.id} className="admin-table-row">
                        <td className="admin-table-cell">
                          <div className="admin-player-info">
                            <div className="admin-player-avatar">
                              <i className="fas fa-user admin-player-icon"></i>
                            </div>
                            <span className="admin-player-name">{player.name}</span>
                          </div>
                        </td>
                        <td className="admin-table-cell">{player.team}</td>
                        <td className="admin-table-cell">{player.position}</td>
                        <td className="admin-table-cell">{player.age}</td>
                        <td className="admin-table-cell">
                          <span className={`admin-status admin-status-${player.status.toLowerCase()}`}>
                            {player.status}
                          </span>
                        </td>
                        <td className="admin-table-cell">
                          <div className="admin-actions">
                            <button className="admin-icon-button">
                              <i className="fas fa-eye admin-action-icon"></i>
                            </button>
                            <button className="admin-icon-button">
                              <i className="fas fa-edit admin-action-icon"></i>
                            </button>
                            <button className="admin-icon-button">
                              <i className="fas fa-trash admin-action-icon"></i>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
          
          {activeTab === 'matches' && (
            <div className="admin-matches-content">
              <div className="admin-section-header">
                <h2 className="admin-section-title">Match Schedule</h2>
                <div className="admin-actions">
                  <button className="admin-button admin-button-secondary">
                    <i className="fas fa-filter admin-action-icon"></i> Filter
                  </button>
                  <button className="admin-button admin-button-primary">
                    <i className="fas fa-plus admin-action-icon"></i> New Match
                  </button>
                </div>
              </div>
              
              <div className="admin-calendar-view">
                <div className="admin-calendar-header">
                  <button className="admin-calendar-nav">
                    <i className="fas fa-chevron-left admin-nav-icon"></i>
                  </button>
                  <h3 className="admin-calendar-title">May 2023</h3>
                  <button className="admin-calendar-nav">
                    <i className="fas fa-chevron-right admin-nav-icon"></i>
                  </button>
                </div>
                
                <div className="admin-calendar-grid">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                    <div key={day} className="admin-day-header">{day}</div>
                  ))}
                  
                  {/* Empty days */}
                  {[...Array(1)].map((_, i) => (
                    <div key={`empty-${i}`} className="admin-day admin-day-empty"></div>
                  ))}
                  
                  {/* Actual days */}
                  {[...Array(31)].map((_, i) => {
                    const day = i + 1;
                    const matchDay = day === 15 || day === 18 || day === 20 || day === 22;
                    
                    return (
                      <div key={day} className={`admin-day ${matchDay ? 'admin-day-match' : ''}`}>
                        <div className="admin-day-number">{day}</div>
                        {matchDay && (
                          <div className="admin-match-info">
                            <div className="admin-match-teams">
                              {matches.find(m => parseInt(m.date.split('-')[2]) === day)?.teamA} vs 
                              {matches.find(m => parseInt(m.date.split('-')[2]) === day)?.teamB}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
          
          {activeTab === 'analytics' && (
            <div className="admin-analytics-content">
              <h2 className="admin-section-title">Performance Analytics</h2>
              
              <div className="admin-analytics-row">
                <div className="admin-chart-card admin-large-chart">
                  <h3 className="admin-chart-title">Team Performance Overview</h3>
                  <div className="admin-chart-placeholder">
                    <div className="admin-bar-chart">
                      <div className="admin-bar" style={{ height: '80%', backgroundColor: '#4CAF50' }}>
                        <span className="admin-bar-label">Lakers</span>
                      </div>
                      <div className="admin-bar" style={{ height: '65%', backgroundColor: '#2196F3' }}>
                        <span className="admin-bar-label">Yankees</span>
                      </div>
                      <div className="admin-bar" style={{ height: '75%', backgroundColor: '#FF9800' }}>
                        <span className="admin-bar-label">Patriots</span>
                      </div>
                      <div className="admin-bar" style={{ height: '90%', backgroundColor: '#E91E63' }}>
                        <span className="admin-bar-label">Blackhawks</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="admin-analytics-row">
                <div className="admin-chart-card">
                  <h3 className="admin-chart-title">Player Distribution</h3>
                  <div className="admin-chart-placeholder">
                    <div className="admin-pie-chart">
                      <div className="admin-pie-slice" style={{ '--value': 40, '--color': '#4CAF50' }}></div>
                      <div className="admin-pie-slice" style={{ '--value': 25, '--color': '#2196F3' }}></div>
                      <div className="admin-pie-slice" style={{ '--value': 20, '--color': '#FF9800' }}></div>
                      <div className="admin-pie-slice" style={{ '--value': 15, '--color': '#E91E63' }}></div>
                    </div>
                  </div>
                </div>
                
                <div className="admin-chart-card">
                  <h3 className="admin-chart-title">Match Statistics</h3>
                  <div className="admin-chart-placeholder">
                    <div className="admin-stats-grid">
                      <div className="admin-stat-item">
                        <span className="admin-stat-value">42</span>
                        <span className="admin-stat-label">Completed</span>
                      </div>
                      <div className="admin-stat-item">
                        <span className="admin-stat-value">18</span>
                        <span className="admin-stat-label">Scheduled</span>
                      </div>
                      <div className="admin-stat-item">
                        <span className="admin-stat-value">6</span>
                        <span className="admin-stat-label">Postponed</span>
                      </div>
                      <div className="admin-stat-item">
                        <span className="admin-stat-value">3</span>
                        <span className="admin-stat-label">Canceled</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          {activeTab === 'settings' && (
            <div className="admin-settings-content">
              <h2 className="admin-section-title">System Settings</h2>
              
              <div className="admin-settings-grid">
                <div className="admin-setting-card">
                  <div className="admin-setting-icon">
                    <i className="fas fa-users-cog admin-setting-icon-content"></i>
                  </div>
                  <h3 className="admin-setting-title">User Management</h3>
                  <p className="admin-setting-description">Manage admin users and permissions</p>
                  <button className="admin-button admin-button-secondary">Configure</button>
                </div>
                
                <div className="admin-setting-card">
                  <div className="admin-setting-icon">
                    <i className="fas fa-bell admin-setting-icon-content"></i>
                  </div>
                  <h3 className="admin-setting-title">Notifications</h3>
                  <p className="admin-setting-description">Configure system notifications</p>
                  <button className="admin-button admin-button-secondary">Configure</button>
                </div>
                
                <div className="admin-setting-card">
                  <div className="admin-setting-icon">
                    <i className="fas fa-shield-alt admin-setting-icon-content"></i>
                  </div>
                  <h3 className="admin-setting-title">Security</h3>
                  <p className="admin-setting-description">Security and access settings</p>
                  <button className="admin-button admin-button-secondary">Configure</button>
                </div>
                
                <div className="admin-setting-card">
                  <div className="admin-setting-icon">
                    <i className="fas fa-database admin-setting-icon-content"></i>
                  </div>
                  <h3 className="admin-setting-title">Backup & Restore</h3>
                  <p className="admin-setting-description">Manage data backups</p>
                  <button className="admin-button admin-button-secondary">Configure</button>
                </div>
              </div>
            </div>
          )}
        </div>
        
        {/* Footer */}
        <div className="admin-footer">
          <div className="admin-footer-content">
            <p className="admin-footer-text">© 2023 SportAdmin Dashboard | All rights reserved</p>
            <div className="admin-footer-links">
              <a href="#" className="admin-footer-link">Privacy Policy</a>
              <a href="#" className="admin-footer-link">Terms of Service</a>
              <a href="#" className="admin-footer-link">Contact Support</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

function App() {
  return (
    <SportsManagementDashboard />
  );
}

export default App;