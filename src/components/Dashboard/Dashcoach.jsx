
// src/App.jsx
import React, { useState } from 'react';
import './Dashcoach.css';

const CoachDashboard = () => {
  // State management
  const [activeTab, setActiveTab] = useState('dashboard');
  const [players] = useState([
    { id: 1, name: 'Alex Morgan', position: 'Forward', stats: { goals: 12, assists: 8, training: 92 } },
    { id: 2, name: 'Megan Rapinoe', position: 'Midfielder', stats: { goals: 7, assists: 14, training: 87 } },
    { id: 3, name: 'Julie Ertz', position: 'Defender', stats: { goals: 3, assists: 5, training: 95 } },
    { id: 4, name: 'Alyssa Naeher', position: 'Goalkeeper', stats: { goals: 0, assists: 1, training: 90 } },
    { id: 5, name: 'Crystal Dunn', position: 'Defender', stats: { goals: 4, assists: 6, training: 89 } },
    { id: 6, name: 'Rose Lavelle', position: 'Midfielder', stats: { goals: 9, assists: 10, training: 91 } },
  ]);
  
  const [schedule] = useState([
    { id: 1, date: '2023-10-15', time: '14:00', opponent: 'Thunder FC', location: 'Home', type: 'League' },
    { id: 2, date: '2023-10-22', time: '16:30', opponent: 'City Rovers', location: 'Away', type: 'League' },
    { id: 3, date: '2023-10-29', time: '13:00', opponent: 'United Stars', location: 'Home', type: 'Cup' },
    { id: 4, date: '2023-11-05', time: '15:00', opponent: 'Dynamo FC', location: 'Away', type: 'League' },
  ]);
  
  const [notifications] = useState([
    { id: 1, message: 'New training schedule uploaded', time: '2 hours ago', read: false },
    { id: 2, message: 'Equipment order confirmed', time: '1 day ago', read: true },
    { id: 3, message: 'Team photos scheduled for next week', time: '3 days ago', read: true },
  ]);
  
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [trainingNotes, setTrainingNotes] = useState('');

  // Handle player selection
  const handlePlayerSelect = (player) => {
    setSelectedPlayer(player);
    setActiveTab('player-detail');
  };

  // Render dashboard content based on active tab
  const renderContent = () => {
    switch(activeTab) {
      case 'dashboard':
        return <DashboardOverview players={players} schedule={schedule} />;
      case 'team':
        return <TeamManagement players={players} onPlayerSelect={handlePlayerSelect} />;
      case 'schedule':
        return <ScheduleView schedule={schedule} />;
      case 'analytics':
        return <AnalyticsDashboard players={players} />;
      case 'player-detail':
        return <PlayerDetail player={selectedPlayer} notes={trainingNotes} setNotes={setTrainingNotes} />;
      default:
        return <DashboardOverview players={players} schedule={schedule} />;
    }
  };

  return (
    <div className="appdash">
      {/* Header */}
      <header className="headerdash">
        <div className="header-leftdash">
          <div className="logodash">
            <span className="logo-icondash">⚽</span>
            <h1>CoachPro Dashboard</h1>
          </div>
        </div>
        <div className="header-rightdash">
          <div className="notificationsdash">
            <button className="notification-btndash">
              <i className="bell-icondash">🔔</i>
              {notifications.filter(n => !n.read).length > 0 && (
                <span className="notification-badgedash">{notifications.filter(n => !n.read).length}</span>
              )}
            </button>
          </div>
          <div className="user-profiledash">
            <div className="avatardash">CS</div>
            <span className="usernamedash">Coach Smith</span>
          </div>
        </div>
      </header>
      
      {/* Main Content */}
      <div className="main-containerdash">
        {/* Sidebar */}
        <nav className="sidebardash">
          <ul className="nav-menudash">
            <li className={activeTab === 'dashboard' ? 'activedash' : ''} onClick={() => setActiveTab('dashboard')}>
              <i className="icondash">📊</i> Dashboard
            </li>
            <li className={activeTab === 'team' ? 'activedash' : ''} onClick={() => setActiveTab('team')}>
              <i className="icondash">👥</i> Team Management
            </li>
            <li className={activeTab === 'schedule' ? 'activedash' : ''} onClick={() => setActiveTab('schedule')}>
              <i className="icondash">📅</i> Schedule
            </li>
            <li className={activeTab === 'analytics' ? 'activedash' : ''} onClick={() => setActiveTab('analytics')}>
              <i className="icondash">📈</i> Analytics
            </li>
            <li>
              <i className="icondash">📋</i> Training Plans
            </li>
            <li>
              <i className="icondash">🎥</i> Video Analysis
            </li>
            <li>
              <i className="icondash">⚙️</i> Settings
            </li>
          </ul>
          
          <div className="sidebar-footerdash">
            <button className="action-buttondash">
              <i className="icondash">➕</i> New Session
            </button>
          </div>
        </nav>
        
        {/* Content Area */}
        <main className="contentdash">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

// Dashboard Overview Component
const DashboardOverview = ({ players, schedule }) => {
  const upcomingGames = schedule.slice(0, 2);
  
  // Calculate team stats
  const teamStats = players.reduce((acc, player) => {
    acc.goals += player.stats.goals;
    acc.assists += player.stats.assists;
    acc.training += player.stats.training;
    return acc;
  }, { goals: 0, assists: 0, training: 0 });
  
  teamStats.training = Math.round(teamStats.training / players.length);
  
  return (
    <div className="dashboard-overviewdash">
      <h2>Dashboard Overview</h2>
      
      <div className="stats-cardsdash">
        <div className="stat-carddash">
          <h3>Team Performance</h3>
          <div className="stat-valuedash">{teamStats.training}%</div>
          <div className="stat-labeldash">Avg. Training Attendance</div>
        </div>
        
        <div className="stat-carddash">
          <h3>Season Goals</h3>
          <div className="stat-valuedash">{teamStats.goals}</div>
          <div className="stat-labeldash">Total Goals Scored</div>
        </div>
        
        <div className="stat-carddash">
          <h3>Upcoming Games</h3>
          <div className="stat-valuedash">{upcomingGames.length}</div>
          <div className="stat-labeldash">Next 14 Days</div>
        </div>
        
        <div className="stat-carddash">
          <h3>Team Health</h3>
          <div className="stat-valuedash">92%</div>
          <div className="stat-labeldash">Players Fit</div>
        </div>
      </div>
      
      <div className="dashboard-griddash">
        <div className="top-performersdash">
          <h3>Top Performers</h3>
          <ul className="performer-listdash">
            {players
              .sort((a, b) => (b.stats.goals + b.stats.assists) - (a.stats.goals + a.stats.assists))
              .slice(0, 3)
              .map(player => (
                <li key={player.id} className="performer-itemdash">
                  <div className="player-avatardash">{player.name.charAt(0)}</div>
                  <div className="player-infodash">
                    <div className="player-namedash">{player.name}</div>
                    <div className="player-statsdash">
                      <span>{player.stats.goals} goals</span>
                      <span>{player.stats.assists} assists</span>
                    </div>
                  </div>
                  <div className="performance-scoredash">
                    {Math.round((player.stats.goals * 2 + player.stats.assists) * 10) / 10}
                  </div>
                </li>
              ))}
          </ul>
        </div>
        
        <div className="upcoming-scheduledash">
          <h3>Upcoming Schedule</h3>
          <ul className="schedule-listdash">
            {upcomingGames.map(game => (
              <li key={game.id} className="schedule-itemdash">
                <div className="game-datedash">
                  <div className="datedash">{game.date.split('-')[2]}</div>
                  <div className="monthdash">Oct</div>
                </div>
                <div className="game-detailsdash">
                  <div className="game-infodash">
                    <span className="game-typedash">{game.type}</span>
                    <span className="game-timedash">{game.time}</span>
                  </div>
                  <div className="game-teamsdash">
                    <span className="teamdash">Your Team</span>
                    <span>vs</span>
                    <span className="teamdash opponentdash">{game.opponent}</span>
                  </div>
                  <div className="game-locationdash">
                    {game.location === 'Home' ? '🏠 Home Field' : '✈️ ' + game.opponent + ' Stadium'}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
        
        <div className="training-highlightsdash">
          <h3>Training Highlights</h3>
          <div className="highlight-containerdash">
            <div className="highlight-carddash">
              <div className="highlight-titledash">Speed Drills</div>
              <div className="highlight-statsdash">
                <span>Avg. Improvement: 8.2%</span>
                <span>Top Performer: Alex Morgan</span>
              </div>
            </div>
            <div className="highlight-carddash">
              <div className="highlight-titledash">Passing Accuracy</div>
              <div className="highlight-statsdash">
                <span>Team Avg: 87%</span>
                <span>Target: 90%</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="quick-actionsdash">
          <h3>Quick Actions</h3>
          <div className="action-buttonsdash">
            <button className="action-btndash">
              <i>📝</i> Add Session Notes
            </button>
            <button className="action-btndash">
              <i>📋</i> Create Lineup
            </button>
            <button className="action-btndash">
              <i>📊</i> Generate Report
            </button>
            <button className="action-btndash">
              <i>📱</i> Send Team Update
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Team Management Component
const TeamManagement = ({ players, onPlayerSelect }) => {
  return (
    <div className="team-managementdash">
      <div className="section-headerdash">
        <h2>Team Management</h2>
        <div className="controlsdash">
          <button className="btndash primarydash">Add Player</button>
          <button className="btndash">Import Roster</button>
          <div className="search-boxdash">
            <input type="text" placeholder="Search players..." />
            <button>🔍</button>
          </div>
        </div>
      </div>
      
      <div className="player-rosterdash">
        <div className="roster-headerdash">
          <div className="header-itemdash">Player</div>
          <div className="header-itemdash">Position</div>
          <div className="header-itemdash">Goals</div>
          <div className="header-itemdash">Assists</div>
          <div className="header-itemdash">Training</div>
          <div className="header-itemdash">Status</div>
        </div>
        
        <div className="player-listdash">
          {players.map(player => (
            <div 
              key={player.id} 
              className="player-rowdash"
              onClick={() => onPlayerSelect(player)}
            >
              <div className="player-infodash">
                <div className="avatardash">{player.name.charAt(0)}</div>
                <div className="namedash">{player.name}</div>
              </div>
              <div className="positiondash">{player.position}</div>
              <div className="goalsdash">{player.stats.goals}</div>
              <div className="assistsdash">{player.stats.assists}</div>
              <div className="trainingdash">
                <div className="progress-bardash">
                  <div 
                    className="progress-filldash" 
                    style={{ width: `${player.stats.training}%` }}
                  ></div>
                  <span>{player.stats.training}%</span>
                </div>
              </div>
              <div className="statusdash">
                <span className="status-badgedash availabledash">Available</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="team-stats-summarydash">
        <h3>Team Statistics</h3>
        <div className="stats-griddash">
          <div className="stat-itemdash">
            <div className="stat-valuedash">12</div>
            <div className="stat-labeldash">Games Played</div>
          </div>
          <div className="stat-itemdash">
            <div className="stat-valuedash">8</div>
            <div className="stat-labeldash">Wins</div>
          </div>
          <div className="stat-itemdash">
            <div className="stat-valuedash">3</div>
            <div className="stat-labeldash">Draws</div>
          </div>
          <div className="stat-itemdash">
            <div className="stat-valuedash">1</div>
            <div className="stat-labeldash">Losses</div>
          </div>
          <div className="stat-itemdash">
            <div className="stat-valuedash">32</div>
            <div className="stat-labeldash">Goals Scored</div>
          </div>
          <div className="stat-itemdash">
            <div className="stat-valuedash">14</div>
            <div className="stat-labeldash">Goals Conceded</div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Schedule View Component
const ScheduleView = ({ schedule }) => {
  return (
    <div className="schedule-viewdash">
      <div className="section-headerdash">
        <h2>Team Schedule</h2>
        <div className="controlsdash">
          <button className="btndash primarydash">Add Event</button>
          <button className="btndash">Sync Calendar</button>
          <div className="view-optionsdash">
            <button className="activedash">List View</button>
            <button>Calendar View</button>
          </div>
        </div>
      </div>
      
      <div className="schedule-listdash">
        {schedule.map(event => (
          <div key={event.id} className="schedule-itemdash">
            <div className="event-datedash">
              <div className="daydash">{event.date.split('-')[2]}</div>
              <div className="monthdash">OCT</div>
            </div>
            <div className="event-detailsdash">
              <div className="event-typedash">{event.type} Match</div>
              <div className="event-titledash">vs {event.opponent}</div>
              <div className="event-metadash">
                <span>⏱️ {event.time}</span>
                <span>{event.location === 'Home' ? '🏠 Home Field' : '✈️ Away'}</span>
              </div>
            </div>
            <div className="event-actionsdash">
              <button className="action-btndash">Edit</button>
              <button className="action-btndash primarydash">Send Reminder</button>
            </div>
          </div>
        ))}
      </div>
      
      <div className="calendar-highlightdash">
        <h3>October Schedule</h3>
        <div className="calendar-viewdash">
          <div className="calendar-griddash">
            {Array.from({ length: 31 }, (_, i) => i + 1).map(day => {
              const hasEvent = schedule.some(event => 
                parseInt(event.date.split('-')[2]) === day
              );
              return (
                <div 
                  key={day} 
                  className={`calendar-daydash ${hasEvent ? 'has-eventdash' : ''}`}
                >
                  {day}
                  {hasEvent && <div className="event-dotdash"></div>}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

// Analytics Dashboard Component
const AnalyticsDashboard = ({ players }) => {
  // Mock data for charts
  const performanceData = players.map(p => ({
    name: p.name,
    goals: p.stats.goals,
    assists: p.stats.assists,
    training: p.stats.training
  }));
  
  return (
    <div className="analytics-dashboarddash">
      <h2>Team Analytics</h2>
      
      <div className="analytics-griddash">
        <div className="chart-containerdash">
          <h3>Goals Contribution</h3>
          <div className="bar-chartdash">
            {performanceData.map((player, index) => (
              <div key={player.name} className="bar-itemdash">
                <div className="bar-labeldash">{player.name}</div>
                <div className="bar-trackdash">
                  <div 
                    className="bar-goalsdash" 
                    style={{ width: `${player.goals * 15}px` }}
                  >
                    <span>{player.goals} G</span>
                  </div>
                  <div 
                    className="bar-assistsdash" 
                    style={{ width: `${player.assists * 15}px` }}
                  >
                    <span>{player.assists} A</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="chart-containerdash">
          <h3>Training Attendance</h3>
          <div className="radar-chartdash">
            <div className="radar-griddash">
              {[0, 1, 2, 3, 4, 5].map(i => (
                <div key={i} className={`radar-ringdash ring-${i}dash`}></div>
              ))}
              <div className="radar-axisdash"></div>
              <div className="radar-axisdash"></div>
              <div className="radar-axisdash"></div>
              
              {performanceData.slice(0, 3).map((player, idx) => (
                <div 
                  key={player.name} 
                  className={`radar-pointdash player-${idx + 1}dash`}
                  style={{
                    left: `${50 + Math.cos(idx * 2 * Math.PI / 3) * player.training * 0.4}%`,
                    top: `${50 + Math.sin(idx * 2 * Math.PI / 3) * player.training * 0.4}%`
                  }}
                >
                  <div className="point-labeldash">{player.name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="chart-containerdash">
          <h3>Performance Trends</h3>
          <div className="line-chartdash">
            <div className="chart-griddash">
              <div className="grid-linedash"></div>
              <div className="grid-linedash"></div>
              <div className="grid-linedash"></div>
              
              <div className="data-linedash" style={{ height: '60%' }}>
                <span className="line-labeldash">Goals</span>
              </div>
              <div className="data-linedash" style={{ height: '40%' }}>
                <span className="line-labeldash">Assists</span>
              </div>
              
              <div className="axis-labeldash">Aug</div>
              <div className="axis-labeldash">Sep</div>
              <div className="axis-labeldash">Oct</div>
            </div>
          </div>
        </div>
        
        <div className="chart-containerdash full-widthdash">
          <h3>Player Comparison</h3>
          <div className="comparison-griddash">
            {players.slice(0, 4).map(player => (
              <div key={player.id} className="player-comparisondash">
                <div className="player-namedash">{player.name}</div>
                <div className="comparison-statsdash">
                  <div className="statdash">
                    <div className="stat-namedash">Goals</div>
                    <div className="stat-bardash">
                      <div 
                        className="stat-valuedash" 
                        style={{ width: `${player.stats.goals * 10}%` }}
                      ></div>
                    </div>
                  </div>
                  <div className="statdash">
                    <div className="stat-namedash">Assists</div>
                    <div className="stat-bardash">
                      <div 
                        className="stat-valuedash" 
                        style={{ width: `${player.stats.assists * 15}%` }}
                      ></div>
                    </div>
                  </div>
                  <div className="statdash">
                    <div className="stat-namedash">Training</div>
                    <div className="stat-bardash">
                      <div 
                        className="stat-valuedash" 
                        style={{ width: `${player.stats.training}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// Player Detail Component
const PlayerDetail = ({ player, notes, setNotes }) => {
  if (!player) return <div>Select a player first</div>;
  
  return (
    <div className="player-detaildash">
      <div className="player-headerdash">
        <div className="player-avatardash">{player.name.charAt(0)}</div>
        <div className="player-infodash">
          <h2>{player.name}</h2>
          <div className="player-metadash">
            <span className="positiondash">{player.position}</span>
            <span className="jerseydash">#10</span>
            <span className="statusdash availabledash">Available</span>
          </div>
        </div>
        <div className="player-actionsdash">
          <button className="btndash">Edit Profile</button>
          <button className="btndash primarydash">Message Player</button>
        </div>
      </div>
      
      <div className="player-contentdash">
        <div className="player-statsdash">
          <h3>Season Statistics</h3>
          <div className="stats-griddash">
            <div className="stat-carddash">
              <div className="stat-valuedash">{player.stats.goals}</div>
              <div className="stat-labeldash">Goals</div>
            </div>
            <div className="stat-carddash">
              <div className="stat-valuedash">{player.stats.assists}</div>
              <div className="stat-labeldash">Assists</div>
            </div>
            <div className="stat-carddash">
              <div className="stat-valuedash">{player.stats.training}%</div>
              <div className="stat-labeldash">Training</div>
            </div>
            <div className="stat-carddash">
              <div className="stat-valuedash">12</div>
              <div className="stat-labeldash">Games Played</div>
            </div>
            <div className="stat-carddash">
              <div className="stat-valuedash">890</div>
              <div className="stat-labeldash">Minutes</div>
            </div>
            <div className="stat-carddash">
              <div className="stat-valuedash">78%</div>
              <div className="stat-labeldash">Pass Accuracy</div>
            </div>
          </div>
        </div>
        
        <div className="player-notesdash">
          <h3>Coach's Notes</h3>
          <textarea 
            value={notes} 
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Add your notes about this player..."
          ></textarea>
          <div className="note-actionsdash">
            <button className="btndash">Save Notes</button>
            <button className="btndash">View History</button>
          </div>
        </div>
        
        <div className="player-performancedash">
          <h3>Performance Trends</h3>
          <div className="performance-chartdash">
            <div className="chart-graphdash">
              <div className="graph-linedash" style={{ height: '70%' }}></div>
              <div className="graph-linedash" style={{ height: '85%' }}></div>
              <div className="graph-linedash" style={{ height: '90%' }}></div>
              <div className="graph-linedash" style={{ height: '75%' }}></div>
              <div className="graph-linedash" style={{ height: '95%' }}></div>
            </div>
            <div className="chart-labelsdash">
              <span>Aug</span>
              <span>Sep</span>
              <span>Oct</span>
              <span>Nov</span>
              <span>Dec</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoachDashboard;