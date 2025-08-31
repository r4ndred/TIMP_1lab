// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Auth from './pages/Auth';
import IncidentsList from './pages/IncidentsList';
import IncidentDetail from './pages/IncidentDetail';
import Profile from './pages/Profile';
import AddIncident from './pages/AddIncident';
import UsersList from './pages/UsersList';
import Navbar from './components/Navbar';

function AppWithRouting() {
  const location = useLocation();
  const token = localStorage.getItem('authToken');
  const showNavbar = token || location.pathname !== '/';

  return (
    <>
      {showNavbar && <Navbar />}
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Auth />} />
          <Route path="/incidents" element={<IncidentsList />} />
          <Route path="/incident/:id" element={<IncidentDetail />} />
          <Route path="/incident/new" element={<AddIncident />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/users" element={<UsersList />} />
        </Routes>
      </main>
    </>
  );
}

function App() {
  return (
    <Router>
      <AppWithRouting />
    </Router>
  );
}

export default App;