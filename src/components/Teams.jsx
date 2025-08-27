// src/components/Teams.jsx
import React, { useState, useEffect, useRef } from 'react';
import * as d3 from 'd3';
import './Styles/Teams.css';

const Teams = () => {
  const svgRef = useRef(null);
  const [teams, setTeams] = useState([]);
  const [selectedStat, setSelectedStat] = useState('wins');
  const [animationType, setAnimationType] = useState('bars');
  const [isLoading, setIsLoading] = useState(true);

  // Sample team data
  const teamData = [
    { id: 1, name: 'Dragons', logo: '🐉', wins: 42, losses: 8, points: 128, goals: 108, rating: 92, color: '#FF6B6B' },
    { id: 2, name: 'Phoenix', logo: '🔥', wins: 38, losses: 12, points: 114, goals: 98, rating: 87, color: '#FF9E58' },
    { id: 3, name: 'Titans', logo: '🏛️', wins: 36, losses: 14, points: 108, goals: 92, rating: 85, color: '#4ECDC4' },
    { id: 4, name: 'Warriors', logo: '⚔️', wins: 32, losses: 18, points: 96, goals: 85, rating: 80, color: '#1A535C' },
    { id: 5, name: 'Eagles', logo: '🦅', wins: 28, losses: 22, points: 84, goals: 78, rating: 76, color: '#FFD166' },
    { id: 6, name: 'Lions', logo: '🦁', wins: 24, losses: 26, points: 72, goals: 70, rating: 70, color: '#06D6A0' },
    { id: 7, name: 'Sharks', logo: '🦈', wins: 20, losses: 30, points: 60, goals: 65, rating: 65, color: '#118AB2' },
    { id: 8, name: 'Wolves', logo: '🐺', wins: 16, losses: 34, points: 48, goals: 58, rating: 60, color: '#073B4C' },
  ];

  // Initialize with sample data
  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setTeams(teamData);
      setIsLoading(false);
    }, 800);
  }, []);

  // Draw visualization with D3
  useEffect(() => {
    if (!teams.length || !svgRef.current) return;
    
    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove(); // Clear previous elements
    
    const width = 800;
    const height = 500;
    const margin = { top: 50, right: 30, bottom: 100, left: 60 };
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;
    
    // Create scales
    const xScale = d3.scaleBand()
      .domain(teams.map(d => d.name))
      .range([0, innerWidth])
      .padding(0.2);
    
    const maxValue = d3.max(teams, d => d[selectedStat]);
    const yScale = d3.scaleLinear()
      .domain([0, maxValue * 1.1])
      .range([innerHeight, 0]);
    
    // Create axes
    const xAxis = d3.axisBottom(xScale);
    const yAxis = d3.axisLeft(yScale);
    
    // Create main group
    const g = svg.append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);
    
    // Add axes
    g.append('g')
      .attr('class', 'x-axis')
      .attr('transform', `translate(0,${innerHeight})`)
      .call(xAxis)
      .selectAll("text")
      .attr("transform", "rotate(-45)")
      .attr("text-anchor", "end")
      .attr("dx", "-0.8em")
      .attr("dy", "0.15em");
    
    g.append('g')
      .attr('class', 'y-axis')
      .call(yAxis);
    
    // Add axis labels
    g.append('text')
      .attr('class', 'y-axis-label')
      .attr('transform', 'rotate(-90)')
      .attr('y', -40)
      .attr('x', -innerHeight / 2)
      .attr('text-anchor', 'middle')
      .text(selectedStat.charAt(0).toUpperCase() + selectedStat.slice(1));
    
    // Add title
    svg.append('text')
      .attr('x', width / 2)
      .attr('y', 30)
      .attr('text-anchor', 'middle')
      .attr('class', 'chart-title')
      .text(`Team Performance: ${selectedStat}`);
    
    // Create visualization based on selected type
    if (animationType === 'bars') {
      // Draw bars with animation
      g.selectAll('.bar')
        .data(teams)
        .enter()
        .append('rect')
        .attr('class', 'bar')
        .attr('x', d => xScale(d.name))
        .attr('y', innerHeight)
        .attr('width', xScale.bandwidth())
        .attr('height', 0)
        .attr('fill', d => d.color)
        .transition()
        .duration(1000)
        .ease(d3.easeCubicOut)
        .attr('y', d => yScale(d[selectedStat]))
        .attr('height', d => innerHeight - yScale(d[selectedStat]));
      
      // Add team logos
      g.selectAll('.team-logo')
        .data(teams)
        .enter()
        .append('text')
        .attr('class', 'team-logo')
        .attr('x', d => xScale(d.name) + xScale.bandwidth() / 2)
        .attr('y', innerHeight + 20)
        .attr('text-anchor', 'middle')
        .attr('font-size', '24px')
        .text(d => d.logo)
        .transition()
        .duration(1000)
        .delay(1000)
        .attr('y', innerHeight + 40);
      
      // Add value labels
      g.selectAll('.value-label')
        .data(teams)
        .enter()
        .append('text')
        .attr('class', 'value-label')
        .attr('x', d => xScale(d.name) + xScale.bandwidth() / 2)
        .attr('y', d => yScale(d[selectedStat]) - 10)
        .attr('text-anchor', 'middle')
        .text(d => d[selectedStat])
        .attr('opacity', 0)
        .transition()
        .duration(800)
        .delay(1200)
        .attr('opacity', 1);
        
    } else if (animationType === 'pie') {
      // Pie chart visualization
      const pie = d3.pie()
        .value(d => d[selectedStat])
        .sort(null);
      
      const arc = d3.arc()
        .innerRadius(0)
        .outerRadius(Math.min(innerWidth, innerHeight) / 2 - 10);
      
      const arcs = pie(teams);
      
      const pieGroup = g.append('g')
        .attr('transform', `translate(${innerWidth / 2}, ${innerHeight / 2})`);
      
      // Draw pie slices with animation
      pieGroup.selectAll('path')
        .data(arcs)
        .enter()
        .append('path')
        .attr('d', arc)
        .attr('fill', d => d.data.color)
        .attr('stroke', '#fff')
        .attr('stroke-width', 2)
        .attr('opacity', 0)
        .transition()
        .duration(800)
        .delay((d, i) => i * 100)
        .attr('opacity', 1);
      
      // Add team logos to pie slices
      pieGroup.selectAll('.pie-logo')
        .data(arcs)
        .enter()
        .append('text')
        .attr('transform', d => {
          const centroid = arc.centroid(d);
          return `translate(${centroid[0]}, ${centroid[1]})`;
        })
        .attr('text-anchor', 'middle')
        .attr('dy', '0.35em')
        .attr('font-size', '20px')
        .text(d => d.data.logo)
        .attr('opacity', 0)
        .transition()
        .duration(500)
        .delay((d, i) => 1000 + i * 100)
        .attr('opacity', 1);
      
      // Add value labels to pie slices
      pieGroup.selectAll('.pie-value')
        .data(arcs)
        .enter()
        .append('text')
        .attr('transform', d => {
          const centroid = arc.centroid(d);
          return `translate(${centroid[0]}, ${centroid[1] + 30})`;
        })
        .attr('text-anchor', 'middle')
        .attr('font-size', '12px')
        .text(d => d.data[selectedStat])
        .attr('opacity', 0)
        .transition()
        .duration(500)
        .delay((d, i) => 1200 + i * 100)
        .attr('opacity', 1);
    }
    
  }, [teams, selectedStat, animationType]);

  return (
    <div className="teams-container">
      <div className="header">
        <h1>Team Performance Visualization</h1>
        <p>Interactive D3.js charts with animated transitions</p>
      </div>
      
      <div className="controls">
        <div className="control-group">
          <label>Select Statistic:</label>
          <select 
            value={selectedStat} 
            onChange={(e) => setSelectedStat(e.target.value)}
          >
            <option value="wins">Wins</option>
            <option value="losses">Losses</option>
            <option value="points">Points</option>
            <option value="goals">Goals</option>
            <option value="rating">Rating</option>
          </select>
        </div>
        
        <div className="control-group">
          <label>Visualization Type:</label>
          <div className="toggle-buttons">
            <button 
              className={animationType === 'bars' ? 'active' : ''}
              onClick={() => setAnimationType('bars')}
            >
              Bar Chart
            </button>
            <button 
              className={animationType === 'pie' ? 'active' : ''}
              onClick={() => setAnimationType('pie')}
            >
              Pie Chart
            </button>
          </div>
        </div>
      </div>
      
      <div className="chart-container">
        {isLoading ? (
          <div className="loader">
            <div className="spinner"></div>
            <p>Loading team data...</p>
          </div>
        ) : (
          <svg ref={svgRef} width={800} height={500}></svg>
        )}
      </div>
      
      <div className="team-list">
        <h2>Team Statistics</h2>
        <div className="team-grid">
          {teams.map(team => (
            <div key={team.id} className="team-card" style={{ borderColor: team.color }}>
              <div className="team-logo" style={{ backgroundColor: team.color }}>
                {team.logo}
              </div>
              <div className="team-info">
                <h3>{team.name}</h3>
                <div className="stats">
                  <div><span>Wins:</span> {team.wins}</div>
                  <div><span>Losses:</span> {team.losses}</div>
                  <div><span>Points:</span> {team.points}</div>
                  <div><span>Goals:</span> {team.goals}</div>
                  <div><span>Rating:</span> {team.rating}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Teams;