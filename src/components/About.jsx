import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { FaTrophy, FaUsers, FaGlobe, FaHeartbeat, FaShieldAlt } from 'react-icons/fa';
import './Styles/About.css';

// Import placeholder images
import sportsBg from './images/sports-bg.jpg';
import team1 from './images/team1.jpg';
import team2 from './images/team2.jpg';
import team3 from './images/team3.jpg';
import team4 from './images/team4.jpg';

const About = () => {
  const teamMembers = [
    { id: 1, name: 'Alex Morgan', role: 'Founder & CEO', bio: 'Former professional athlete with 10+ years in sports management', img: team1 },
    { id: 2, name: 'Jamie Chen', role: 'Tech Director', bio: 'Sports tech innovator with background in React development', img: team2 },
    { id: 3, name: 'Marcus Rivera', role: 'Community Manager', bio: 'Connects athletes and fans through digital experiences', img: team3 },
    { id: 4, name: 'Priya Sharma', role: 'Content Lead', bio: 'Sports journalist with passion for athlete storytelling', img: team4 }
  ];

  const milestones = [
    { year: '2018', event: 'Founded with vision to revolutionize sports engagement' },
    { year: '2019', event: 'Launched first community features' },
    { year: '2020', event: 'Reached 1 million active users' },
    { year: '2022', event: 'Expanded to 15 sports categories' },
    { year: '2024', event: 'Launched mobile apps for iOS and Android' }
  ];

  return (
    <div className="about-container">
      <Helmet>
        <title>About Us - AllSport | Connecting Sports Communities</title>
        <meta name="description" content="Learn about AllSport's mission to connect athletes, fans and sports communities worldwide through innovative technology" />
      </Helmet>

      {/* Hero Section */}
      <div 
        className="hero-section"
        style={{
          background: `linear-gradient(rgba(0, 30, 60, 0.7), rgba(0, 30, 60, 0.7)), url(${sportsBg}) center/cover no-repeat`
        }}
      >
        <div className="hero-content">
          <h1>Fueling Passion for Sports Worldwide</h1>
          <p>Connecting athletes, fans and communities through innovative technology</p>
        </div>
      </div>

      {/* Mission Section */}
      <section className="mission-section">
        <div className="mission-content">
          <h2>Our Mission</h2>
          <p>At AllSport, we believe sports have the power to transform lives and build communities. Our mission is to create digital experiences that make sports more accessible, engaging, and connected for everyone - from amateur athletes to professional teams and dedicated fans.</p>
          
          <div className="stats-grid">
            <div className="stat-card">
              <FaUsers className="stat-icon" />
              <h3>2M+</h3>
              <p>Active Community Members</p>
            </div>
            <div className="stat-card">
              <FaGlobe className="stat-icon" />
              <h3>50+</h3>
              <p>Countries Supported</p>
            </div>
            <div className="stat-card">
              <FaTrophy className="stat-icon" />
              <h3>120+</h3>
              <p>Sports Categories</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section">
        <h2>Our Core Values</h2>
        <div className="values-grid">
          <div className="value-card">
            <FaHeartbeat className="value-icon" />
            <h3>Passion First</h3>
            <p>We live and breathe sports, and it shows in everything we create</p>
          </div>
          <div className="value-card">
            <FaUsers className="value-icon" />
            <h3>Community Focused</h3>
            <p>Building connections is at the heart of our platform</p>
          </div>
          <div className="value-card">
            <FaShieldAlt className="value-icon" />
            <h3>Integrity</h3>
            <p>We champion fair play both on and off the field</p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section">
        <h2>Meet Our Team</h2>
        <p className="team-subtitle">Athletes, innovators, and sports enthusiasts united by a common passion</p>
        
        <div className="team-grid">
          {teamMembers.map(member => (
            <div key={member.id} className="team-card">
              <div className="team-img-container">
                <img 
                  src={member.img} 
                  alt={member.name}
                  className="team-img"
                />
              </div>
              <h3>{member.name}</h3>
              <p className="role">{member.role}</p>
              <p className="bio">{member.bio}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline Section */}
      <section className="timeline-section">
        <h2>Our Journey</h2>
        <div className="timeline">
          {milestones.map((milestone, index) => (
            <div key={index} className={`milestone ${index % 2 === 0 ? 'left' : 'right'}`}>
              <div className="milestone-content">
                <h3>{milestone.year}</h3>
                <p>{milestone.event}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Join Our Sports Revolution</h2>
          <p>Be part of the community that's changing how the world experiences sports</p>
          <div className="cta-buttons">
            <Link to="/loginw" className="cta-button primary">Join Now</Link>
            <Link to="/contacts" className="cta-button secondary">Contacts</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;