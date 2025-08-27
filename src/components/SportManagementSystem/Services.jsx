// src/App.js
import React, { useState } from 'react';
import './Services.css';

const ServicesPage = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [expandedService, setExpandedService] = useState(null);

  const services = [
    {
      id: 1,
      title: "Athlete Management",
      description: "Comprehensive representation and career planning for professional athletes.",
      icon: "🏃‍♂️",
      category: "athletes",
      features: [
        "Contract negotiations",
        "Brand endorsements",
        "Career development",
        "Financial planning",
        "Media relations"
      ]
    },
    {
      id: 2,
      title: "Event Management",
      description: "End-to-end planning and execution of sports events and tournaments.",
      icon: "🏟️",
      category: "events",
      features: [
        "Venue selection & management",
        "Sponsorship acquisition",
        "Logistics coordination",
        "Marketing & promotion",
        "Participant registration"
      ]
    },
    {
      id: 3,
      title: "Facility Management",
      description: "Optimization and operation of sports facilities for maximum efficiency.",
      icon: "🏀",
      category: "facilities",
      features: [
        "Maintenance scheduling",
        "Resource allocation",
        "Staff management",
        "Revenue optimization",
        "Safety compliance"
      ]
    },
    {
      id: 4,
      title: "Sponsorship Solutions",
      description: "Strategic partnerships between brands and sports properties.",
      icon: "🤝",
      category: "commercial",
      features: [
        "Sponsorship valuation",
        "Proposal development",
        "Activation planning",
        "ROI measurement",
        "Relationship management"
      ]
    },
    {
      id: 5,
      title: "Talent Scouting",
      description: "Identification and recruitment of promising athletic talent.",
      icon: "🔍",
      category: "athletes",
      features: [
        "Performance analysis",
        "Potential assessment",
        "Recruitment strategy",
        "Talent database",
        "Scouting network"
      ]
    },
    {
      id: 6,
      title: "Marketing & Media",
      description: "Strategic communication and brand building for sports entities.",
      icon: "📱",
      category: "commercial",
      features: [
        "Digital strategy",
        "Social media management",
        "PR campaigns",
        "Content creation",
        "Crisis management"
      ]
    }
  ];

  const filteredServices = activeTab === 'all' 
    ? services 
    : services.filter(service => service.category === activeTab);

  const toggleService = (id) => {
    setExpandedService(expandedService === id ? null : id);
  };

  return (
    <div className="sports-management-system">
      {/* <header className="header">
        <div className="logo-container">
          <div className="logo">SPORT</div>
          <div className="tagline">Management Solutions</div>
        </div>
        <nav className="nav">
          <button>Home</button>
          <button className="active">Services</button>
          <button>Clients</button>
          <button>Testimonials</button>
          <button>Contact</button>
        </nav>
      </header> */}

      <div className="hero">
        <div className="hero-content">
          <h1>Elevating Sports Excellence Through Professional Management</h1>
          <p>Comprehensive solutions for athletes, teams, and sports organizations</p>
          <div className="stats-container">
            <div className="stat">
              <div className="stat-value">850+</div>
              <div className="stat-label">Athletes Managed</div>
            </div>
            <div className="stat">
              <div className="stat-value">240+</div>
              <div className="stat-label">Events Organized</div>
            </div>
            <div className="stat">
              <div className="stat-value">$120M+</div>
              <div className="stat-label">Sponsorships Secured</div>
            </div>
          </div>
        </div>
      </div>

      <div className="services-container">
        <div className="section-header">
          <h2>Our Professional Services</h2>
          <p>Tailored solutions for every aspect of sports management</p>
        </div>

        <div className="service-tabs">
          <button 
            className={activeTab === 'all' ? 'active' : ''}
            onClick={() => setActiveTab('all')}
          >
            All Services
          </button>
          <button 
            className={activeTab === 'athletes' ? 'active' : ''}
            onClick={() => setActiveTab('athletes')}
          >
            Athlete Services
          </button>
          <button 
            className={activeTab === 'events' ? 'active' : ''}
            onClick={() => setActiveTab('events')}
          >
            Event Management
          </button>
          <button 
            className={activeTab === 'facilities' ? 'active' : ''}
            onClick={() => setActiveTab('facilities')}
          >
            Facility Services
          </button>
          <button 
            className={activeTab === 'commercial' ? 'active' : ''}
            onClick={() => setActiveTab('commercial')}
          >
            Commercial
          </button>
        </div>

        <div className="services-grid">
          {filteredServices.map(service => (
            <div 
              key={service.id} 
              className={`service-card ${expandedService === service.id ? 'expanded' : ''}`}
              onClick={() => toggleService(service.id)}
            >
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p className="description">{service.description}</p>
              
              {expandedService === service.id && (
                <div className="service-details">
                  <h4>Key Features:</h4>
                  <ul>
                    {service.features.map((feature, index) => (
                      <li key={index}>{feature}</li>
                    ))}
                  </ul>
                  <button className="cta-button">Request Service</button>
                </div>
              )}
              
              <div className="service-footer">
                <span className="learn-more">
                  {expandedService === service.id ? 'Show Less' : 'Learn More'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="contact-cta">
        <div className="cta-content">
          <h2>Ready to Elevate Your Sports Career or Organization?</h2>
          <p>Our team of experts is ready to discuss your needs and create a customized solution</p>
          <div className="cta-buttons">
            <button className="primary-cta">Schedule Consultation</button>
            <button className="secondary-cta">
              <a href="/contacts">Contact Us</a>
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}

export default ServicesPage;