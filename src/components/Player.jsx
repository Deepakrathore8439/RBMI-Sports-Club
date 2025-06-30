import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const PlayerDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [player, setPlayer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    position: '',
    jerseyNumber: '',
    team: '',
    height: '',
    weight: '',
    birthDate: '',
    nationality: '',
    stats: {}
  });

  useEffect(() => {
    const fetchPlayer = async () => {
      try {
        const response = await axios.get(`/api/players/${id}`);
        setPlayer(response.data);
        setFormData(response.data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchPlayer();
  }, [id]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleStatChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      stats: {
        ...formData.stats,
        [name]: value
      }
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put(`/api/players/${id}`, formData);
      setPlayer(response.data);
      setEditing(false);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this player?')) {
      try {
        await axios.delete(`/api/players/${id}`);
        navigate('/players');
      } catch (err) {
        setError(err.message);
      }
    }
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">Error: {error}</div>;
  if (!player) return <div className="not-found">Player not found</div>;

  return (
    <div className="player-detail-container">
      <div className="player-header">
        {editing ? (
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            className="edit-input"
          />
        ) : (
          <h1>{player.name}</h1>
        )}
        
        <div className="player-actions">
          {!editing ? (
            <>
              <button onClick={() => setEditing(true)} className="edit-btn">
                Edit Player
              </button>
              <button onClick={handleDelete} className="delete-btn">
                Delete Player
              </button>
            </>
          ) : (
            <>
              <button onClick={handleSubmit} className="save-btn">
                Save Changes
              </button>
              <button onClick={() => setEditing(false)} className="cancel-btn">
                Cancel
              </button>
            </>
          )}
        </div>
      </div>

      <div className="player-content">
        <div className="player-image-section">
          <img 
            src={player.imageUrl || '/default-player.jpg'} 
            alt={player.name} 
            className="player-image"
          />
          {editing && (
            <input
              type="text"
              name="imageUrl"
              value={formData.imageUrl || ''}
              onChange={handleInputChange}
              placeholder="Image URL"
              className="edit-input"
            />
          )}
        </div>

        <div className="player-info-section">
          <h2>Player Information</h2>
          <div className="info-grid">
            <div className="info-item">
              <span className="info-label">Position:</span>
              {editing ? (
                <select
                  name="position"
                  value={formData.position}
                  onChange={handleInputChange}
                  className="edit-select"
                >
                  <option value="Forward">Forward</option>
                  <option value="Midfielder">Midfielder</option>
                  <option value="Defender">Defender</option>
                  <option value="Goalkeeper">Goalkeeper</option>
                </select>
              ) : (
                <span className="info-value">{player.position}</span>
              )}
            </div>

            <div className="info-item">
              <span className="info-label">Jersey Number:</span>
              {editing ? (
                <input
                  type="number"
                  name="jerseyNumber"
                  value={formData.jerseyNumber}
                  onChange={handleInputChange}
                  className="edit-input"
                />
              ) : (
                <span className="info-value">{player.jerseyNumber}</span>
              )}
            </div>

            <div className="info-item">
              <span className="info-label">Team:</span>
              {editing ? (
                <input
                  type="text"
                  name="team"
                  value={formData.team}
                  onChange={handleInputChange}
                  className="edit-input"
                />
              ) : (
                <span className="info-value">{player.team}</span>
              )}
            </div>

            <div className="info-item">
              <span className="info-label">Height:</span>
              {editing ? (
                <input
                  type="text"
                  name="height"
                  value={formData.height}
                  onChange={handleInputChange}
                  className="edit-input"
                />
              ) : (
                <span className="info-value">{player.height}</span>
              )}
            </div>

            <div className="info-item">
              <span className="info-label">Weight:</span>
              {editing ? (
                <input
                  type="text"
                  name="weight"
                  value={formData.weight}
                  onChange={handleInputChange}
                  className="edit-input"
                />
              ) : (
                <span className="info-value">{player.weight}</span>
              )}
            </div>

            <div className="info-item">
              <span className="info-label">Birth Date:</span>
              {editing ? (
                <input
                  type="date"
                  name="birthDate"
                  value={formData.birthDate}
                  onChange={handleInputChange}
                  className="edit-input"
                />
              ) : (
                <span className="info-value">
                  {new Date(player.birthDate).toLocaleDateString()}
                </span>
              )}
            </div>

            <div className="info-item">
              <span className="info-label">Nationality:</span>
              {editing ? (
                <input
                  type="text"
                  name="nationality"
                  value={formData.nationality}
                  onChange={handleInputChange}
                  className="edit-input"
                />
              ) : (
                <span className="info-value">{player.nationality}</span>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="player-stats-section">
        <h2>Player Statistics</h2>
        <div className="stats-grid">
          {Object.entries(player.stats).map(([statName, statValue]) => (
            <div key={statName} className="stat-item">
              <span className="stat-label">{statName}:</span>
              {editing ? (
                <input
                  type="number"
                  name={statName}
                  value={formData.stats[statName] || ''}
                  onChange={handleStatChange}
                  className="edit-input"
                />
              ) : (
                <span className="stat-value">{statValue}</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {editing && (
        <div className="add-stat-section">
          <h3>Add New Stat</h3>
          <div className="add-stat-form">
            <input
              type="text"
              placeholder="Stat name"
              className="edit-input"
            />
            <input
              type="number"
              placeholder="Value"
              className="edit-input"
            />
            <button className="add-btn">Add Stat</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PlayerDetail;