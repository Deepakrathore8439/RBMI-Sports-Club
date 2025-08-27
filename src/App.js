
import React from 'react';
// import { BrowserRouter as  Routes, Route } from 'react-router-dom';
import { Routes, Route } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import MainContent from './components/MainContent';
import Footer from './components/Footer';
import Login from './components/Login';
import Register from './components/Register';
import Events from './components/Events';
import About from './components/About';
import Teams from './components/Teams';
import Sport from './components/Sports';

// Dashboard components
import Dashplayer from './components/Dashboard/Dashplayer';
import Dashcoach from './components/Dashboard/Dashcoach';
import Dashadmin from './components/Dashboard/Dashadmin';

// Sport management system
import Services from './components/SportManagementSystem/Services';
import Privacy from './components/SportManagementSystem/Privacy';
import Affiliate from './components/SportManagementSystem/Affiliate';

// Gethelp
import FAQ from './components/Gethelp/FAQ';
import Support from './components/Gethelp/Support';
import Contacts from './components/Gethelp/Contacts';
import Feedback from './components/Gethelp/Feedback';


// coaches page
// import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import {createTheme } from '@mui/material';

// import { FaRegQuestionCircle } from 'react-icons/fa';

const theme = createTheme({
  palette: {
    primary: {
      main: '#2c3e50',
    },
    secondary: {
      main: '#e74c3c',
    },
    background: {
      default: '#f5f7fa',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
});



function App() {
  return (
     
    <div className="App">

      <Navbar />
      <Routes>
        <Route path="/" element={<MainContent />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />


        {/* Other routes... */}
        <Route path='/events' element={<Events />} />
        <Route path='/teams' element={<Teams />} />
        <Route path='/sport' element={<Sport />} />
        {/* <Route path='/cal' element={<cal />} /> */}
        {/* <Route path='/player-dashboard' element={<PlayerDashboard />} /> */}


{ /* Dashboard components */ }
        <Route path='/dashplayer' element={<Dashplayer />} />
        <Route path='/dashcoach' element={<Dashcoach />} />
        <Route path='/dashadmin' element={<Dashadmin />} />

{/* footer and navbar sport management */}
        <Route path='/about' element={<About />} />
        <Route path='/services' element={<Services />} />
        <Route path='/privacy' element={<Privacy />} />
        <Route path='/affiliate' element={<Affiliate />} />


{/* footer and  get help */}
        <Route path='/faq' element={<FAQ />} />
        <Route path='/support' element={<Support />} />
        <Route path='/contacts' element={<Contacts />} />
        <Route path='/feedback' element={<Feedback />} />
       



        </Routes>
      <Footer />
    </div>
  );
}

export default App;