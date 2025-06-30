
import React from 'react';
// import { BrowserRouter as  Routes, Route } from 'react-router-dom';
import { Routes, Route } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import MainContent from './components/MainContent';
import Footer from './components/Footer';
import Login from './components/Register';
import Register from './components/Login';






function App() {
  return (
    <div className="App">
      <Navbar />
      <Routes>
        <Route path="/" element={<MainContent />} />
        {/* <Route path="/login" element={<Login />} /> */}

        <Route path="/login" element={<Login />} />
        {/* Other routes... */}

        <Route path="/register" element={<Register />} />
      </Routes>

      

      
      <Footer />
    </div>
  );
}

export default App;