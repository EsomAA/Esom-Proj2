import React from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import TherapistPage from './TherapistPage';
import ClientPage from './ClientPage';
import SessionPage from './SessionPage';

function App() {
  return (
    <Router>
      <div className="home-page">
        <h2>Management System</h2>
        <nav>
          <Link to="/TherapistPage">Therapists</Link>
          <Link to="/ClientPage">Clients</Link>
          <Link to="/SessionPage">Sessions</Link>
        </nav>
        <Routes>
          <Route path="/TherapistPage" element={<TherapistPage />} />
          <Route path="/ClientPage" element={<ClientPage />} />
          <Route path="/SessionPage" element={<SessionPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;