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

  // Day 02 - Part 01 States
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setLoginError("");

    if (!loginEmail.trim()) {
      setLoginError("Email is required.");
      return;
    }

    if (!loginEmail.includes("@")) {
      setLoginError("Please enter a valid email.");
      return;
    }

    if (!loginPassword) {
      setLoginError("Password is required.");
      return;
    }

    if (loginPassword.length < 6) {
      setLoginError("Password must be at least 6 characters.");
      return;
    }

    setLoginLoading(true);

    setTimeout(() => {
      setLoginLoading(false);
      setLoggedIn(true);
      setPage("dashboard");
    }, 800);
  };

  const handleRegister = () => {
    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim();
    const password = document.getElementById("registerPassword").value;
    const confirmPassword = document.getElementById("registerConfirmPassword").value;

    if (!name) {
      alert("Full name is required.");
      return;
    }

    if (!email || !email.includes("@")) {
      alert("Please enter a valid email.");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    alert("Account created successfully.");
    setShowRegister(false);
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

          {showRegister ? (
            <div className="auth-form">
              <h1>Create Account</h1>
              <p className="subtitle">Integrated Secure Case & Document Platform</p>
              
              <label>Full Name</label>
              <input type="text" placeholder="Full Name" id="registerName" />

              <label>Email</label>
              <input type="email" placeholder="Email" id="registerEmail" />

              <label>Password</label>
              <input type="password" placeholder="Password" id="registerPassword" />

              <label>Confirm Password</label>
              <input type="password" placeholder="Confirm Password" id="registerConfirmPassword" />

              <button type="button" className="login-btn" onClick={handleRegister}>
                Create Account
              </button>

              <button
                type="button"
                className="register-link"
                onClick={() => setShowRegister(false)}
              >
                Already have an account? Login
              </button>
            </div>
          ) : (
            <div>
              <h1>Welcome Back</h1>
              <p className="subtitle">Integrated Secure Case & Document Platform</p>

              {loginError && <div className="error-message">{loginError}</div>}

              <form onSubmit={handleLogin}>
                <label>Email / Username</label>
                <input
                  type="text"
                  placeholder="Email or Username"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                />

                <label>Password</label>
                <input
                  type="password"
                  placeholder="Password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                />

                <button type="submit" className="login-btn" disabled={loginLoading}>
                  {loginLoading ? "Signing in..." : "LOGIN"}
                </button>
              </form>

              <button
                type="button"
                className="register-link"
                onClick={() => setShowRegister(true)}
              >
                Create an account
              </button>
            </div>
          )}

          <p className="footer-text">Secure Digital Investigation Platform</p>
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
