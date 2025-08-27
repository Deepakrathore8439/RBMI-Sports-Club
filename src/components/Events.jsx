import React, { useState, useEffect } from 'react';
import './Styles/Events.css';

const SportsEventSystem = () => {
  // Initial sports events data
  const initialEvents = [
    { id: 1, name: 'Summer Soccer Cup', date: '2023-07-15', time: '18:00', location: 'City Stadium', sport: 'Soccer', teams: ['Team Alpha', 'Team Bravo'], status: 'Upcoming' },
    { id: 2, name: 'Basketball Championship', date: '2023-07-20', time: '20:30', location: 'Sports Arena', sport: 'Basketball', teams: ['Red Hawks', 'Blue Eagles'], status: 'Upcoming' },
    { id: 3, name: 'Tennis Open', date: '2023-07-10', time: '15:00', location: 'Grand Tennis Court', sport: 'Tennis', teams: ['Player A', 'Player B'], status: 'Completed' },
    { id: 4, name: 'Marathon Race', date: '2023-08-05', time: '09:00', location: 'Central Park', sport: 'Running', teams: ['Individual Participants'], status: 'Upcoming' },
    { id: 5, name: 'Swimming Championship', date: '2023-07-25', time: '14:00', location: 'Aquatic Center', sport: 'Swimming', teams: ['Dolphins', 'Sharks'], status: 'Upcoming' },
    { id: 6, name: 'Volleyball Tournament', date: '2023-07-12', time: '17:00', location: 'Beach Courts', sport: 'Volleyball', teams: ['Team Spike', 'Team Block'], status: 'Completed' },
  ];

  // Sports types for dropdown
  const sportsTypes = [
    'Soccer', 'Basketball', 'Tennis', 'Running', 
    'Swimming', 'Volleyball', 'Cricket', 'Hockey',
    'Golf', 'Rugby', 'Baseball', 'Cycling'
  ];

  // State declarations
  const [events, setEvents] = useState(initialEvents);
  const [formData, setFormData] = useState({ 
    name: '', 
    date: '', 
    time: '', 
    location: '', 
    sport: sportsTypes[0], 
    teams: ['', ''], 
    status: 'Upcoming' 
  });
  const [editId, setEditId] = useState(null);
  const [filter, setFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [stats, setStats] = useState({ total: 0, upcoming: 0, completed: 0 });
  const [activeSport, setActiveSport] = useState('All');
  
  // Calculate statistics
  useEffect(() => {
    const total = events.length;
    const upcoming = events.filter(e => e.status === 'Upcoming').length;
    const completed = events.filter(e => e.status === 'Completed').length;
    
    setStats({ total, upcoming, completed });
  }, [events]);

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Handle team input changes
  const handleTeamChange = (index, value) => {
    const newTeams = [...formData.teams];
    newTeams[index] = value;
    setFormData(prev => ({ ...prev, teams: newTeams }));
  };

  // Add a new team input
  const addTeamInput = () => {
    setFormData(prev => ({ ...prev, teams: [...prev.teams, ''] }));
  };

  // Remove a team input
  const removeTeamInput = (index) => {
    if (formData.teams.length <= 2) return;
    const newTeams = formData.teams.filter((_, i) => i !== index);
    setFormData(prev => ({ ...prev, teams: newTeams }));
  };

  // Handle form submission (Add/Update)
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Clean team inputs
    const cleanedTeams = formData.teams.filter(team => team.trim() !== '');
    
    if (editId) {
      // Update existing event
      setEvents(events.map(event => 
        event.id === editId ? { ...formData, id: editId, teams: cleanedTeams } : event
      ));
      setEditId(null);
    } else {
      // Add new event
      const newEvent = { ...formData, id: Date.now(), teams: cleanedTeams };
      setEvents([...events, newEvent]);
    }
    
    // Reset form
    setFormData({ 
      name: '', 
      date: '', 
      time: '', 
      location: '', 
      sport: sportsTypes[0], 
      teams: ['', ''], 
      status: 'Upcoming' 
    });
  };

  // Prepare event for editing
  const handleEdit = (event) => {
    setFormData({
      name: event.name,
      date: event.date,
      time: event.time,
      location: event.location,
      sport: event.sport,
      teams: [...event.teams],
      status: event.status
    });
    setEditId(event.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Delete an event
  const handleDelete = (id) => {
    setEvents(events.filter(event => event.id !== id));
  };

  // Toggle event status
  const toggleStatus = (id) => {
    setEvents(events.map(event => 
      event.id === id 
        ? { ...event, status: event.status === 'Upcoming' ? 'Completed' : 'Upcoming' } 
        : event
    ));
  };

  // Filter events based on selected criteria
  const filteredEvents = events.filter(event => {
    const matchesFilter = filter === 'All' || event.status === filter;
    const matchesSport = activeSport === 'All' || event.sport === activeSport;
    const matchesSearch = searchTerm === '' || 
      event.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.teams.some(team => team.toLowerCase().includes(searchTerm.toLowerCase()));
    
    return matchesFilter && matchesSport && matchesSearch;
  });

  // Format date for display
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <div className="sports-event-system">
      {/* Header */}
      <header>
        <h1>Sports Event Management</h1>
        <div className="stats-container">
          <div className="stat-card">
            <h3>Total Events</h3>
            <p>{stats.total}</p>
          </div>
          <div className="stat-card">
            <h3>Upcoming</h3>
            <p>{stats.upcoming}</p>
          </div>
          <div className="stat-card">
            <h3>Completed</h3>
            <p>{stats.completed}</p>
          </div>
        </div>
      </header>

      {/* Add/Edit Form */}
      <section className="form-section">
        <h2>{editId ? 'Edit Sports Event' : 'Add New Sports Event'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Event Name:</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Enter event name"
              />
            </div>
            <div className="form-group">
              <label>Sport Type:</label>
              <select
                name="sport"
                value={formData.sport}
                onChange={handleChange}
                required
              >
                {sportsTypes.map((sport, index) => (
                  <option key={index} value={sport}>{sport}</option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label>Date:</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Time:</label>
              <input
                type="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Location:</label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                required
                placeholder="Enter location"
              />
            </div>
          </div>
          
          <div className="form-group">
            <label>Teams/Participants:</label>
            <div className="teams-container">
              {formData.teams.map((team, index) => (
                <div key={index} className="team-input">
                  <input
                    type="text"
                    value={team}
                    onChange={(e) => handleTeamChange(index, e.target.value)}
                    required={index < 2}
                    placeholder={`Team ${index + 1}`}
                  />
                  {index >= 2 && (
                    <button 
                      type="button" 
                      className="remove-team"
                      onClick={() => removeTeamInput(index)}
                    >
                      &times;
                    </button>
                  )}
                </div>
              ))}
              <button 
                type="button" 
                className="add-team"
                onClick={addTeamInput}
              >
                + Add Team
              </button>
            </div>
          </div>
          
          <div className="form-group">
            <label>Status:</label>
            <div className="status-options">
              <label>
                <input
                  type="radio"
                  name="status"
                  value="Upcoming"
                  checked={formData.status === 'Upcoming'}
                  onChange={handleChange}
                />
                Upcoming
              </label>
              <label>
                <input
                  type="radio"
                  name="status"
                  value="Completed"
                  checked={formData.status === 'Completed'}
                  onChange={handleChange}
                />
                Completed
              </label>
            </div>
          </div>
          
          <div className="form-actions">
            <button type="submit" className="btn primary">
              {editId ? 'Update' : 'Add'} Event
            </button>
            {editId && (
              <button 
                type="button" 
                className="btn secondary"
                onClick={() => {
                  setEditId(null);
                  setFormData({ 
                    name: '', 
                    date: '', 
                    time: '', 
                    location: '', 
                    sport: sportsTypes[0], 
                    teams: ['', ''], 
                    status: 'Upcoming' 
                  });
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>

      {/* Controls Section */}
      <section className="controls-section">
        <div className="search-filter">
          <input
            type="text"
            placeholder="Search events, teams, or locations..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          
          <div className="filter-buttons">
            <button 
              className={filter === 'All' ? 'active' : ''}
              onClick={() => setFilter('All')}
            >
              All Events
            </button>
            <button 
              className={filter === 'Upcoming' ? 'active' : ''}
              onClick={() => setFilter('Upcoming')}
            >
              Upcoming
            </button>
            <button 
              className={filter === 'Completed' ? 'active' : ''}
              onClick={() => setFilter('Completed')}
            >
              Completed
            </button>
          </div>
        </div>
        
        <div className="sport-filter">
          <h3>Filter by Sport:</h3>
          <div className="sport-tags">
            <button 
              className={activeSport === 'All' ? 'active' : ''}
              onClick={() => setActiveSport('All')}
            >
              All Sports
            </button>
            {sportsTypes.map((sport, index) => (
              <button 
                key={index}
                className={activeSport === sport ? 'active' : ''}
                onClick={() => setActiveSport(sport)}
              >
                {sport}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Events List */}
      <section className="events-section">
        <h2>Sports Events ({filteredEvents.length})</h2>
        
        {filteredEvents.length === 0 ? (
          <div className="no-events">
            <p>No events found matching your criteria</p>
          </div>
        ) : (
          <div className="events-grid">
            {filteredEvents.map(event => (
              <div key={event.id} className={`event-card ${event.status.toLowerCase()}`}>
                <div className="event-header">
                  <span className={`status-badge ${event.status.toLowerCase()}`}>
                    {event.status}
                  </span>
                  <h3>{event.name}</h3>
                  <span className="sport-tag">{event.sport}</span>
                </div>
                
                <div className="event-details">
                  <div className="detail">
                    <span>📅</span>
                    <p>{formatDate(event.date)}</p>
                  </div>
                  <div className="detail">
                    <span>🕒</span>
                    <p>{event.time}</p>
                  </div>
                  <div className="detail">
                    <span>📍</span>
                    <p>{event.location}</p>
                  </div>
                </div>
                
                <div className="event-teams">
                  <h4>Teams/Participants:</h4>
                  <div className="team-list">
                    {event.teams.map((team, index) => (
                      <span key={index} className="team-badge">
                        {team}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="event-actions">
                  <button 
                    className={`status-toggle ${event.status === 'Upcoming' ? 'upcoming' : 'completed'}`}
                    onClick={() => toggleStatus(event.id)}
                  >
                    Mark as {event.status === 'Upcoming' ? 'Completed' : 'Upcoming'}
                  </button>
                  <button 
                    className="edit-btn"
                    onClick={() => handleEdit(event)}
                  >
                    Edit
                  </button>
                  <button 
                    className="delete-btn"
                    onClick={() => handleDelete(event.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Footer */}
      <footer>
        <p>Sports Event Management System © 2023</p>
        <p>Track, manage, and organize your sports events efficiently</p>
      </footer>
    </div>
  );
};

export default SportsEventSystem;