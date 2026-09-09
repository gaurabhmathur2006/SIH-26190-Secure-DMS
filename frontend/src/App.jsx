import { useState } from "react";
import "./App.css";
import Dashboard from "./Dashboard";
import Cases from "./Cases";
import CaseDetails from "./CaseDetails";
import UploadDocument from "./pages/UploadDocument";
import Search from "./pages/Search";
import DocumentDetails from "./pages/DocumentDetails";
import AuditLogs from "./pages/AuditLogs";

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
            Upload Document
          </button>
          <button
            className={page === "search" ? "active-nav" : ""}
            onClick={() => setPage("search")}
          >
            Search
          </button>
          <button
            className={page === "doc-details" ? "active-nav" : ""}
            onClick={() => setPage("doc-details")}
          >
            Doc Details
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
        {page === "documents" && <UploadDocument />}
        {page === "search" && <Search />}
        {page === "doc-details" && <DocumentDetails />}
        {page === "audit" && <AuditLogs />}
      </main>
    </div>
  );
}

export default App;
