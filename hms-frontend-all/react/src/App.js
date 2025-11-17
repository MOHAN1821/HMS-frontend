import React from "react";
export default function App() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: 40 }}>
      <h1>Hospital Management System — Frontend (React)</h1>
      <p>Minimal demo frontend. Replace with your real HMS UI.</p>
      <section style={{ marginTop: 20 }}>
        <h2>Quick Links</h2>
        <ul>
          <li>Admin Dashboard</li>
          <li>Patients</li>
          <li>Appointments</li>
        </ul>
      </section>
      <footer style={{ marginTop: 40, color: "#666" }}>
        <small>Deployed with Docker & docker-compose</small>
      </footer>
    </div>
  );
}
