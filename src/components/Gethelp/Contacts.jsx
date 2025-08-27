import React, { useState } from 'react';

const ContactUs = () => {
  // State management
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Reusable style objects
  const styles = {
    container: {
      maxWidth: '56rem',
      margin: '0 auto',
      padding: '1.5rem'
    },
    heading: {
      fontSize: '1.875rem',
      fontWeight: 'bold',
      color: '#1f2937',
      marginBottom: '0.5rem'
    },
    subheading: {
      color: '#4b5563',
      marginBottom: '2rem'
    },
    card: {
      backgroundColor: '#ffffff',
      borderRadius: '0.5rem',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
      padding: '1.5rem'
    },
    successMessage: {
      backgroundColor: '#d1fae5',
      color: '#065f46',
      padding: '1rem',
      borderRadius: '0.375rem',
      marginBottom: '1.5rem'
    },
    formGrid: {
      display: 'grid',
      gridTemplateColumns: '1fr',
      gap: '1.5rem'
    },
    formGroup: {
      marginBottom: '1.5rem'
    },
    label: {
      display: 'block',
      color: '#374151',
      fontWeight: '500',
      marginBottom: '0.5rem'
    },
    input: {
      width: '100%',
      padding: '0.5rem 1rem',
      border: '1px solid #d1d5db',
      borderRadius: '0.5rem',
      outline: 'none',
      boxSizing: 'border-box'
    },
    inputFocus: {
      borderColor: '#3b82f6',
      boxShadow: '0 0 0 2px rgba(59, 130, 246, 0.2)'
    },
    inputError: {
      borderColor: '#ef4444'
    },
    errorText: {
      color: '#ef4444',
      fontSize: '0.875rem',
      marginTop: '0.25rem'
    },
    textarea: {
      width: '100%',
      padding: '0.5rem 1rem',
      border: '1px solid #d1d5db',
      borderRadius: '0.5rem',
      minHeight: '8rem',
      outline: 'none',
      resize: 'vertical',
      boxSizing: 'border-box'
    },
    button: {
      width: '100%',
      backgroundColor: '#3b82f6',
      color: 'white',
      fontWeight: 'bold',
      padding: '0.75rem 1rem',
      borderRadius: '0.5rem',
      border: 'none',
      cursor: 'pointer',
      transition: 'background-color 0.2s'
    },
    buttonHover: {
      backgroundColor: '#2563eb'
    },
    contactSection: {
      marginTop: '3rem',
      paddingTop: '2rem',
      borderTop: '1px solid #e5e7eb'
    },
    contactGrid: {
      display: 'grid',
      gridTemplateColumns: '1fr',
      gap: '1rem'
    },
    contactItem: {
      display: 'flex',
      alignItems: 'flex-start'
    },
    iconWrapper: {
      backgroundColor: '#dbeafe',
      padding: '0.75rem',
      borderRadius: '9999px',
      marginRight: '1rem'
    },
    icon: {
      height: '1.5rem',
      width: '1.5rem',
      color: '#3b82f6'
    }
  };

  // Media queries for responsive design
  const mediaQueries = {
    md: '@media (min-width: 768px)'
  };

  // Apply responsive styles
  Object.assign(styles.formGrid, {
    [mediaQueries.md]: {
      gridTemplateColumns: 'repeat(2, 1fr)'
    }
  });

  Object.assign(styles.contactGrid, {
    [mediaQueries.md]: {
      gridTemplateColumns: 'repeat(3, 1fr)'
    }
  });

  // Event handlers
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  const validate = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validate()) {
      // Form submission logic would go here
      console.log('Form submitted:', formData);
      
      // Reset form
      setFormData({ name: '', email: '', subject: '', message: '' });
      setIsSubmitted(true);
      
      setTimeout(() => setIsSubmitted(false), 3000);
    }
  };

  // Helper function to get input styles
  const getInputStyle = (fieldName) => {
    return {
      ...styles.input,
      ...(errors[fieldName] ? styles.inputError : {}),
      ':focus': errors[fieldName] ? styles.inputFocus : {}
    };
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Contact Us</h1>
      <p style={styles.subheading}>
        Have questions about our sports management system? Reach out to our support team.
      </p>
      
      <div style={styles.card}>
        {isSubmitted && (
          <div style={styles.successMessage}>
            Thank you for your message! We'll get back to you soon.
          </div>
        )}
        
        <form onSubmit={handleSubmit}>
          <div style={styles.formGrid}>
            <div style={styles.formGroup}>
              <label htmlFor="name" style={styles.label}>
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                style={getInputStyle('name')}
                placeholder="John Doe"
              />
              {errors.name && <p style={styles.errorText}>{errors.name}</p>}
            </div>
            
            <div style={styles.formGroup}>
              <label htmlFor="email" style={styles.label}>
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                style={getInputStyle('email')}
                placeholder="john@example.com"
              />
              {errors.email && <p style={styles.errorText}>{errors.email}</p>}
            </div>
          </div>
          
          <div style={styles.formGroup}>
            <label htmlFor="subject" style={styles.label}>
              Subject
            </label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              style={getInputStyle('subject')}
              placeholder="How can we help?"
            />
            {errors.subject && <p style={styles.errorText}>{errors.subject}</p>}
          </div>
          
          <div style={styles.formGroup}>
            <label htmlFor="message" style={styles.label}>
              Message
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              style={{
                ...styles.textarea,
                ...(errors.message ? styles.inputError : {}),
                ':focus': errors.message ? styles.inputFocus : {}
              }}
              placeholder="Tell us about your inquiry..."
            ></textarea>
            {errors.message && <p style={styles.errorText}>{errors.message}</p>}
          </div>
          
          <div style={styles.formGroup}>
            <button
              type="submit"
              style={styles.button}
              onMouseOver={(e) => e.target.style.backgroundColor = styles.buttonHover.backgroundColor}
              onMouseOut={(e) => e.target.style.backgroundColor = styles.button.backgroundColor}
            >
              Send Message
            </button>
          </div>
        </form>
        
        <div style={styles.contactSection}>
          <h2 style={{...styles.heading, fontSize: '1.25rem', marginBottom: '1rem'}}>
            Additional Contact Info
          </h2>
          <div style={styles.contactGrid}>
            <div style={styles.contactItem}>
              <div style={styles.iconWrapper}>
                <svg xmlns="http://www.w3.org/2000/svg" style={styles.icon} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div>
                <h3 style={{...styles.heading, fontSize: '1rem', marginBottom: '0.25rem'}}>Phone</h3>
                <p style={styles.subheading}>+1 (555) 123-4567</p>
              </div>
            </div>
            
            <div style={styles.contactItem}>
              <div style={styles.iconWrapper}>
                <svg xmlns="http://www.w3.org/2000/svg" style={styles.icon} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h3 style={{...styles.heading, fontSize: '1rem', marginBottom: '0.25rem'}}>Email</h3>
                <p style={styles.subheading}>support@sportsmanager.com</p>
              </div>
            </div>
            
            <div style={styles.contactItem}>
              <div style={styles.iconWrapper}>
                <svg xmlns="http://www.w3.org/2000/svg" style={styles.icon} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <h3 style={{...styles.heading, fontSize: '1rem', marginBottom: '0.25rem'}}>Office</h3>
                <p style={styles.subheading}>123 Sports Ave, Stadium City, SC 54321</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;