import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import EventManagement from "./pages/EventManagement";
import CueSheets from "./pages/CueSheets";

function App() {
  return (
    <Router>
      <nav style={{ padding: "10px", background: "#1976d2", color: "white" }}>
        <Link to="/" style={{ margin: "0 10px", color: "white" }}>Dashboard</Link>
        <Link to="/events" style={{ margin: "0 10px", color: "white" }}>Events</Link>
        <Link to="/cuesheets" style={{ margin: "0 10px", color: "white" }}>Cue Sheets</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/events" element={<EventManagement />} />
        <Route path="/cuesheets" element={<CueSheets />} />
      </Routes>
    </Router>
  );
}

export default App;
