
import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <div className="dashboard">
      <nav className="dashboard-nav">
        <h2>AccessPath 2.0</h2>
        <Link to="/">Logout</Link>
      </nav>

      <div className="dashboard-content">
        <h1>Welcome to Your Dashboard!</h1>
        <p>Manage your accessible journeys from one place.</p>

        <div className="dashboard-cards">
          <div className="dashboard-card">
            <h3>Smart Navigation</h3>
            <p>Find accessible routes to your destination.</p>
          </div>

          <div className="dashboard-card">
            <h3>Report Obstacle</h3>
            <p>Report potholes, stairs and blocked ramps.</p>
          </div>

          <div className="dashboard-card">
            <h3>Accessible Places</h3>
            <p>Find accessible hospitals, parks and public places.</p>
          </div>

          <div className="dashboard-card">
            <h3>Saved Routes</h3>
            <p>View your favourite routes.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
