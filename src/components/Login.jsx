

import React, { useState } from 'react';

const SportsLoginPage = () => {
  const [credentials, setCredentials] = useState({
    email: '',
    password: ''
  });
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login credentials:', credentials);
    // Add your authentication logic here
  };

  return (
    <div style={styles.pageContainer}>
      <div style={styles.loginContainer}>
        <div style={styles.header}>
          <h1 style={styles.title}>SPORTS MANAGEMENT SYSTEM</h1>
          <div style={styles.logo}>🏆</div>
        </div>
        
        <form onSubmit={handleSubmit} style={styles.form}>
          {/* Email Input */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>Email ID</label>
            <input
              type="email"
              name="email"
              value={credentials.email}
              onChange={handleChange}
              style={styles.input}
              placeholder="Enter email ID"
              required
            />
          </div>
          
          {/* Password Input */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              name="password"
              value={credentials.password}
              onChange={handleChange}
              style={styles.input}
              placeholder="Enter password"
              required
            />
          </div>
          
          {/* Login Button */}
           <button type="submit" style={styles.loginButton}>
            LOGIN
          </button> 
        


          {/* Footer Links */}
          <div style={styles.footer}>
            <a href="#" style={styles.link}>Forgot Password?</a>
            <div style={styles.divider}>|</div>
            <a href="./Register" style={styles.link}>Register</a>
          </div>
        </form>
      </div>
    </div>
  );
};

const styles = {
  pageContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    backgroundColor: '#f5f5f5',
    backgroundImage: 'linear-gradient(to bottom right, #e6f7ff, #ffffff)',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
  },
  loginContainer: {
    width: '350px',
    padding: '30px',
    borderRadius: '10px',
    backgroundColor: '#ffffff',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
    textAlign: 'center'
  },
  header: {
    marginBottom: '25px'
  },
  title: {
    fontSize: '22px',
    color: '#1a3d7c',
    margin: '0 0 10px 0',
    fontWeight: '600'
  },
  logo: {
    fontSize: '48px',
    margin: '10px 0'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  },
  inputGroup: {
    textAlign: 'left'
  },
  label: {
    display: 'block',
    marginBottom: '8px',
    fontWeight: '500',
    color: '#333',
    fontSize: '14px'
  },
  input: {
    width: '100%',
    padding: '12px 15px',
    borderRadius: '6px',
    border: '1px solid #ddd',
    fontSize: '16px',
    boxSizing: 'border-box',
    transition: 'border 0.3s',
  },
  loginButton: {
    backgroundColor: '#1a3d7c',
    color: 'white',
    border: 'none',
    padding: '12px',
    borderRadius: '6px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'background-color 0.3s',
  },
  footer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '15px',
    marginTop: '10px',
    fontSize: '14px'
  },
  link: {
    color: '#3498db',
    textDecoration: 'none',
    cursor: 'pointer',
  },
  divider: {
    color: '#ccc'
  }
};

export default SportsLoginPage;
