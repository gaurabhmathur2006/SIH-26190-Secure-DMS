import { useState } from "react";
import "./App.css";
import Dashboard from "./Dashboard";
import Cases from "./Cases";
import CaseDetails from "./CaseDetails";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [page, setPage] = useState("dashboard");
  const [selectedCase, setSelectedCase] = useState(null);

  const handleLogin = (e) => {
    e.preventDefault();
    setLoggedIn(true);
    setPage("dashboard");
  };

  const handleLogout = () => {
    setLoggedIn(false);
    setPage("dashboard");
    setSelectedCase(null);
  };

  const openCase = (caseData) => {
    setSelectedCase(caseData);
    setPage("case-details");
  };

  if (!loggedIn) {
    return (
      <div className="login-page">
        <div className="login-box">
          <div className="login-logo">ISCDP</div>
          <h1>Welcome Back</h1>
          <p className="subtitle">
            Integrated Secure Case & Document Platform
          </p>
          <form onSubmit={handleLogin}>
            <label>Email / Username</label>
            <input type="text" placeholder="Enter your email" required />
            <label>Password</label>
            <input type="password" placeholder="Enter your password" required />
            <button type="submit" className="login-btn">
              LOGIN
            </button>
          </form>
          <p className="footer-text">
            Secure Digital Investigation Platform
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="sidebar-logo">ISCDP</div>
        <nav className="sidebar-nav">
          <button
            className={page === "dashboard" ? "active-nav" : ""}
            onClick={() => setPage("dashboard")}
          >
            Dashboard
          </button>
          <button
            className={page === "cases" ? "active-nav" : ""}
            onClick={() => setPage("cases")}
          >
            Cases
          </button>
          <button
            className={page === "documents" ? "active-nav" : ""}
            onClick={() => setPage("documents")}
          >
            Documents
          </button>
          <button
            className={page === "search" ? "active-nav" : ""}
            onClick={() => setPage("search")}
          >
            Search
          </button>
          <button
            className={page === "audit" ? "active-nav" : ""}
            onClick={() => setPage("audit")}
          >
            Audit Logs
          </button>
        </nav>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </aside>

      <main className="main-area">
        {page === "dashboard" && <Dashboard onNavigate={setPage} />}
        {page === "cases" && <Cases onOpenCase={openCase} />}
        {page === "case-details" && (
          <CaseDetails
            caseData={selectedCase}
            onBack={() => setPage("cases")}
          />
        )}
        {page === "documents" && (
          <div className="placeholder-page">
            <h1>Documents</h1>
            <p>Document management module will be integrated here.</p>
          </div>
        )}
        {page === "search" && (
          <div className="placeholder-page">
            <h1>Search</h1>
            <p>Advanced case and document search will be available here.</p>
          </div>
        )}
        {page === "audit" && (
          <div className="placeholder-page">
            <h1>Audit Logs</h1>
            <p>Security and activity logs will be displayed here.</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;