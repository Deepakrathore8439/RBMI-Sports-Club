// src/App.js
import React, { useState } from 'react';
import './Dashplayer.css';

const SportsUserDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [notifications] = useState([
    { id: 1, title: 'Match Reminder', message: 'Your next match is in 2 days', time: '2 hours ago', read: false },
    { id: 2, title: 'New Message', message: 'Coach sent you a new training plan', time: '5 hours ago', read: true },
    { id: 3, title: 'Achievement', message: 'You earned the Top Scorer badge', time: '1 day ago', read: true },
  ]);
  
  const [upcomingMatches] = useState([
    { id: 1, opponent: 'Red Dragons', date: '2023-06-15', time: '18:00', venue: 'City Stadium' },
    { id: 2, opponent: 'Blue Sharks', date: '2023-06-22', time: '19:30', venue: 'Community Field' },
    { id: 3, opponent: 'Golden Eagles', date: '2023-06-29', time: '17:00', venue: 'Regional Arena' },
  ]);
  
  const [trainingSchedule] = useState([
    { id: 1, type: 'Strength Training', date: '2023-06-12', time: '17:00-19:00' },
    { id: 2, type: 'Team Practice', date: '2023-06-14', time: '18:00-20:00' },
    { id: 3, type: 'Tactical Session', date: '2023-06-19', time: '17:30-19:30' },
  ]);
  
  const [performanceStats] = useState({
    matchesPlayed: 24,
    goals: 18,
    assists: 12,
    distanceCovered: '86.5 km',
    passAccuracy: '87%',
    recentPerformance: [8.2, 7.8, 8.5, 9.0, 7.9]
  });
  
  const [teamMembers] = useState([
    { id: 1, name: 'Alex Johnson', position: 'Forward', status: 'Active' },
    { id: 2, name: 'Sam Wilson', position: 'Midfielder', status: 'Active' },
    { id: 3, name: 'Jordan Lee', position: 'Defender', status: 'Injured' },
    { id: 4, name: 'Taylor Brown', position: 'Goalkeeper', status: 'Active' },
  ]);

  return (
    <div className="sports-dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <div className="user-header-left">
          <div className="user-logo">
            <i className="fas fa-futbol"></i>
            <span>SportConnect</span>
          </div>
          <nav className="user-main-nav">
            <button 
              className={`user-nav-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
              onClick={() => setActiveTab('dashboard')}
            >
              <i className="fas fa-home"></i>
              <span>Dashboard</span>
            </button>
            <button 
              className={`user-nav-btn ${activeTab === 'schedule' ? 'active' : ''}`}
              onClick={() => setActiveTab('schedule')}
            >
              <i className="fas fa-calendar-alt"></i>
              <span>Schedule</span>
            </button>
            <button 
              className={`user-nav-btn ${activeTab === 'stats' ? 'active' : ''}`}
              onClick={() => setActiveTab('stats')}
            >
              <i className="fas fa-chart-line"></i>
              <span>Statistics</span>
            </button>
            <button 
              className={`user-nav-btn ${activeTab === 'team' ? 'active' : ''}`}
              onClick={() => setActiveTab('team')}
            >
              <i className="fas fa-users"></i>
              <span>My Team</span>
            </button>
          </nav>
        </div>
        <div className="user-header-right">
          <div className="user-search-box">
            <i className="fas fa-search"></i>
            <input type="text" placeholder="Search..." />
          </div>
          <div className="user-actions">
            <button className="action-btn notification-btn">
              <i className="fas fa-bell"></i>
              <span className="notification-badge">3</span>
            </button>
            <div className="user-profile">
              <div className="avatar">
                <i className="fas fa-user"></i>
              </div>
              <div className="user-info">
                <span className="user-name">Michael Jordan</span>
                <span className="user-role">Forward</span>
              </div>
            </div>
          </div>
        </div>
      </header>
      
      {/* Main Content */}
      <main className="dashboard-content">
        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div className="dashboard-tab">
            <div className="welcome-banner">
              <h1>Welcome back, Michael!</h1>
              <p>You have 1 upcoming match and 2 training sessions this week.</p>
              <button className="user-primary-btn">View Schedule</button>
            </div>
            
            <div className="user-stats-grid">
              <div className="stat-card">
                <div className="stat-icon" style={{ backgroundColor: '#4CAF50' }}>
                  <i className="fas fa-running"></i>
                </div>
                <div className="stat-info">
                  <h3>Matches Played</h3>
                  <p>{performanceStats.matchesPlayed}</p>
                </div>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon" style={{ backgroundColor: '#2196F3' }}>
                  <i className="fas fa-futbol"></i>
                </div>
                <div className="stat-info">
                  <h3>Goals Scored</h3>
                  <p>{performanceStats.goals}</p>
                </div>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon" style={{ backgroundColor: '#FF9800' }}>
                  <i className="fas fa-handshake"></i>
                </div>
                <div className="stat-info">
                  <h3>Assists</h3>
                  <p>{performanceStats.assists}</p>
                </div>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon" style={{ backgroundColor: '#E91E63' }}>
                  <i className="fas fa-road"></i>
                </div>
                <div className="stat-info">
                  <h3>Distance Covered</h3>
                  <p>{performanceStats.distanceCovered}</p>
                </div>
              </div>
            </div>
            
            <div className="content-row">
              <div className="upcoming-matches">
                <h2>Upcoming Matches</h2>
                <div className="matches-list">
                  {upcomingMatches.map(match => (
                    <div key={match.id} className="match-card">
                      <div className="match-date">
                        <div className="match-day">{new Date(match.date).getDate()}</div>
                        <div className="match-month">{new Date(match.date).toLocaleString('default', { month: 'short' })}</div>
                      </div>
                      <div className="match-details">
                        <h3>vs {match.opponent}</h3>
                        <p><i className="fas fa-clock"></i> {match.time} | <i className="fas fa-map-marker-alt"></i> {match.venue}</p>
                      </div>
                      <button className="match-action">Details</button>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="notifications">
                <h2>Notifications</h2>
                <div className="notifications-list">
                  {notifications.map(notification => (
                    <div 
                      key={notification.id} 
                      className={`notification-item ${notification.read ? 'read' : 'unread'}`}
                    >
                      <div className="notification-icon">
                        <i className="fas fa-bell"></i>
                      </div>
                      <div className="notification-content">
                        <h3>{notification.title}</h3>
                        <p>{notification.message}</p>
                        <span>{notification.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="performance-chart">
              <h2>Recent Performance</h2>
              <div className="chart-container">
                <div className="chart-bars">
                  {performanceStats.recentPerformance.map((score, index) => (
                    <div key={index} className="chart-bar">
                      <div className="bar" style={{ height: `${score * 10}%` }}>
                        <span className="bar-value">{score}</span>
                      </div>
                      <div className="bar-label">Match {index + 1}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
        
        {/* Schedule Tab */}
        {activeTab === 'schedule' && (
          <div className="schedule-tab">
            <h1>My Schedule</h1>
            <div className="schedule-controls">
              <div className="view-options">
                <button className="view-option active">Week</button>
                <button className="view-option">Month</button>
              </div>
              <div className="date-navigation">
                <button className="nav-btn"><i className="fas fa-chevron-left"></i></button>
                <span className="current-week">June 12 - June 18, 2023</span>
                <button className="nav-btn"><i className="fas fa-chevron-right"></i></button>
              </div>
            </div>
            
            <div className="calendar">
              <div className="calendar-header">
                <div className="day-header">Sunday</div>
                <div className="day-header">Monday</div>
                <div className="day-header">Tuesday</div>
                <div className="day-header">Wednesday</div>
                <div className="day-header">Thursday</div>
                <div className="day-header">Friday</div>
                <div className="day-header">Saturday</div>
              </div>
              
              <div className="calendar-body">
                {[...Array(7)].map((_, dayIndex) => (
                  <div key={dayIndex} className="calendar-day">
                    <div className="day-number">{12 + dayIndex}</div>
                    <div className="day-events">
                      {trainingSchedule
                        .filter(training => new Date(training.date).getDate() === 12 + dayIndex)
                        .map(training => (
                          <div key={training.id} className="event training">
                            <div className="event-time">{training.time}</div>
                            <div className="event-title">{training.type}</div>
                            <div className="event-location">Training Field</div>
                          </div>
                        ))}
                      
                      {upcomingMatches
                        .filter(match => new Date(match.date).getDate() === 12 + dayIndex)
                        .map(match => (
                          <div key={match.id} className="event match">
                            <div className="event-time">{match.time}</div>
                            <div className="event-title">vs {match.opponent}</div>
                            <div className="event-location">{match.venue}</div>
                          </div>
                        ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
        
        {/* Statistics Tab */}
        {activeTab === 'stats' && (
          <div className="stats-tab">
            <h1>My Performance Statistics</h1>
            
            <div className="stats-overview">
              <div className="main-stats">
                <div className="stat-big">
                  <div className="stat-value">{performanceStats.goals}</div>
                  <div className="stat-label">Goals</div>
                </div>
                <div className="stat-big">
                  <div className="stat-value">{performanceStats.assists}</div>
                  <div className="stat-label">Assists</div>
                </div>
                <div className="stat-big">
                  <div className="stat-value">{performanceStats.passAccuracy}</div>
                  <div className="stat-label">Pass Accuracy</div>
                </div>
              </div>
              
              <div className="progress-stats">
                <div className="progress-item">
                  <div className="progress-label">
                    <span>Shooting Accuracy</span>
                    <span>78%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: '78%' }}></div>
                  </div>
                </div>
                
                <div className="progress-item">
                  <div className="progress-label">
                    <span>Tackle Success</span>
                    <span>85%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: '85%' }}></div>
                  </div>
                </div>
                
                <div className="progress-item">
                  <div className="progress-label">
                    <span>Distance Covered</span>
                    <span>{performanceStats.distanceCovered}</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: '70%' }}></div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="stats-charts">
              <div className="chart-card">
                <h2>Goals per Match</h2>
                <div className="chart-container">
                  <div className="goals-chart">
                    {[1, 0.8, 1.2, 0.9, 1.1, 0.7, 1.3].map((value, index) => (
                      <div key={index} className="chart-bar">
                        <div className="bar" style={{ height: `${value * 80}px` }}></div>
                        <div className="bar-label">W{index + 1}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="chart-card">
                <h2>Performance Trends</h2>
                <div className="chart-container">
                  <div className="trend-chart">
                    <div className="trend-line" style={{ '--points': '30,45,60,75,65,80,90' }}></div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="match-history">
              <h2>Recent Match Performance</h2>
              <table className="performance-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Opponent</th>
                    <th>Result</th>
                    <th>Goals</th>
                    <th>Assists</th>
                    <th>Rating</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Jun 10</td>
                    <td>Red Dragons</td>
                    <td>W 3-1</td>
                    <td>2</td>
                    <td>1</td>
                    <td>9.0</td>
                  </tr>
                  <tr>
                    <td>Jun 3</td>
                    <td>Blue Sharks</td>
                    <td>D 2-2</td>
                    <td>1</td>
                    <td>1</td>
                    <td>7.9</td>
                  </tr>
                  <tr>
                    <td>May 27</td>
                    <td>Golden Eagles</td>
                    <td>W 4-0</td>
                    <td>1</td>
                    <td>2</td>
                    <td>8.5</td>
                  </tr>
                  <tr>
                    <td>May 20</td>
                    <td>Thunder FC</td>
                    <td>L 1-2</td>
                    <td>1</td>
                    <td>0</td>
                    <td>7.2</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
        
        {/* Team Tab */}
        {activeTab === 'team' && (
          <div className="team-tab">
            <h1>My Team - Thunder Strikers</h1>
            
            <div className="team-overview">
              <div className="team-info">
                <div className="team-logo">
                  <i className="fas fa-bolt"></i>
                </div>
                <div className="team-details">
                  <div className="team-stats">
                    <div className="team-stat">
                      <span>Matches</span>
                      <strong>24</strong>
                    </div>
                    <div className="team-stat">
                      <span>Wins</span>
                      <strong>18</strong>
                    </div>
                    <div className="team-stat">
                      <span>Draws</span>
                      <strong>4</strong>
                    </div>
                    <div className="team-stat">
                      <span>Losses</span>
                      <strong>2</strong>
                    </div>
                  </div>
                  <div className="team-coach">
                    <span>Coach:</span>
                    <strong>David Martinez</strong>
                  </div>
                </div>
              </div>
              
              <div className="team-actions">
                <button className="team-action-btn">
                  <i className="fas fa-comments"></i>
                  <span>Team Chat</span>
                </button>
                <button className="team-action-btn">
                  <i className="fas fa-file-alt"></i>
                  <span>Team Docs</span>
                </button>
                <button className="team-action-btn">
                  <i className="fas fa-trophy"></i>
                  <span>Team Stats</span>
                </button>
              </div>
            </div>
            
            <div className="team-members">
              <h2>Team Members</h2>
              <div className="members-grid">
                {teamMembers.map(member => (
                  <div key={member.id} className="member-card">
                    <div className="member-avatar">
                      <i className="fas fa-user"></i>
                    </div>
                    <div className="member-info">
                      <h3>{member.name}</h3>
                      <p>{member.position}</p>
                      <span className={`member-status ${member.status.toLowerCase()}`}>{member.status}</span>
                    </div>
                    <button className="member-action">Message</button>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="team-schedule">
              <h2>Upcoming Team Events</h2>
              <div className="events-list">
                <div className="team-event">
                  <div className="event-date">
                    <div className="event-day">15</div>
                    <div className="event-month">JUN</div>
                  </div>
                  <div className="event-details">
                    <h3>Match vs Red Dragons</h3>
                    <p><i className="fas fa-clock"></i> 18:00 | <i className="fas fa-map-marker-alt"></i> City Stadium</p>
                  </div>
                  <div className="event-actions">
                    <button className="event-action">RSVP</button>
                  </div>
                </div>
                
                <div className="team-event">
                  <div className="event-date">
                    <div className="event-day">17</div>
                    <div className="event-month">JUN</div>
                  </div>
                  <div className="event-details">
                    <h3>Team Meeting</h3>
                    <p><i className="fas fa-clock"></i> 19:00 | <i className="fas fa-map-marker-alt"></i> Club House</p>
                  </div>
                  <div className="event-actions">
                    <button className="event-action">RSVP</button>
                  </div>
                </div>
                
                <div className="team-event">
                  <div className="event-date">
                    <div className="event-day">19</div>
                    <div className="event-month">JUN</div>
                  </div>
                  <div className="event-details">
                    <h3>Tactical Session</h3>
                    <p><i className="fas fa-clock"></i> 17:30 | <i className="fas fa-map-marker-alt"></i> Training Field</p>
                  </div>
                  <div className="event-actions">
                    <button className="event-action">RSVP</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

function App() {
  return <SportsUserDashboard />;
}

export default App;