function Dashboard({ onNavigate }) {
  return (
    <div className="dashboard-page">
      <div className="topbar">
        <div>
          <h1>Dashboard</h1>
          <p>Integrated Secure Case & Document Platform</p>
        </div>
        <div className="user-info">Investigator</div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Cases</h3>
          <strong>12</strong>
        </div>
        <div className="stat-card">
          <h3>Total Documents</h3>
          <strong>45</strong>
        </div>
        <div className="stat-card">
          <h3>Recent Uploads</h3>
          <strong>08</strong>
        </div>
        <div className="stat-card">
          <h3>Recent Activity</h3>
          <strong>20</strong>
        </div>
      </div>

      <div className="dashboard-section">
        <div className="section-header">
          <h2>Recent Cases</h2>
          <button
            className="primary-btn"
            onClick={() => onNavigate("cases")}
          >
            View All Cases
          </button>
        </div>
        <div className="recent-case">
          <div>
            <strong>CASE-001</strong>
            <p>Cyber Fraud Investigation</p>
          </div>
          <span className="status active">Active</span>
        </div>
        <div className="recent-case">
          <div>
            <strong>CASE-002</strong>
            <p>Digital Evidence Analysis</p>
          </div>
          <span className="status closed">Closed</span>
        </div>
      </div>

      <div className="dashboard-section">
        <h2>Recent Activity</h2>
        <div className="activity-row">
          Document uploaded to CASE-001 <small>10 minutes ago</small>
        </div>
        <div className="activity-row">
          Document integrity verified <small>30 minutes ago</small>
        </div>
        <div className="activity-row">
          New case created: CASE-003 <small>1 hour ago</small>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;