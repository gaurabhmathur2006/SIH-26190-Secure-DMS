import { useState } from "react";
import "./App.css";
import Dashboard from "./Dashboard";
import Cases from "./Cases";
import CaseDetails from "./CaseDetails";
import UploadDocument from "./pages/UploadDocument";
import Search from "./pages/Search";
import DocumentDetails from "./pages/DocumentDetails";
import AuditLogs from "./pages/AuditLogs";
import { loginUser, registerUser, logoutUser } from "./api";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [page, setPage] = useState("dashboard");
  const [selectedCase, setSelectedCase] = useState(null);

  // Day 02 - Part 01 Login States
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);

  // Day 02 - Part 01 Register States
  const [showRegister, setShowRegister] = useState(false);
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regConfirmPassword, setRegConfirmPassword] = useState("");
  const [regError, setRegError] = useState("");
  const [regSuccess, setRegSuccess] = useState("");

  const resetFormState = () => {
    setLoginError("");
    setRegError("");
    setRegSuccess("");
  };

  const toggleAuthMode = (toRegister) => {
    resetFormState();
    setShowRegister(toRegister);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    resetFormState();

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

    try {
      setLoginLoading(true);

      const data = await loginUser({
        email: loginEmail,
        password: loginPassword,
      });

      if (data.success) {
        setLoggedIn(true);
        setPage("dashboard");

        if (data.user) {
          localStorage.setItem("user", JSON.stringify(data.user));
        }

        if (data.token) {
          localStorage.setItem("token", data.token);
        }
      } else {
        setLoginError(data.message || "Login failed.");
      }
    } catch (error) {
      setLoginError("Backend server is not available.");
    } finally {
      setLoginLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    resetFormState();

    if (!regName.trim()) {
      setRegError("Full name is required.");
      return;
    }

    if (!regEmail.trim() || !regEmail.includes("@")) {
      setRegError("Please enter a valid email.");
      return;
    }

    if (regPassword.length < 6) {
      setRegError("Password must be at least 6 characters.");
      return;
    }

    if (regPassword !== regConfirmPassword) {
      setRegError("Passwords do not match.");
      return;
    }

    try {
      const data = await registerUser({
        name: regName,
        email: regEmail,
        password: regPassword,
      });

      if (data.success) {
        setRegSuccess("Account created successfully! Please login.");

        setTimeout(() => {
          setRegName("");
          setRegEmail("");
          setRegPassword("");
          setRegConfirmPassword("");
          toggleAuthMode(false);
        }, 1200);
      } else {
        setRegError(data.message || "Registration failed.");
      }
    } catch (error) {
      setRegError("Backend server is not available.");
    }
  };

  const handleLogout = async () => {
    try {
      await logoutUser();
    } catch (error) {
      console.log("Logout API unavailable");
    }

    localStorage.removeItem("user");
    localStorage.removeItem("token");

    setLoggedIn(false);
    setPage("dashboard");
    setSelectedCase(null);

    setLoginEmail("");
    setLoginPassword("");

    resetFormState();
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
              
              {regError && <div className="error-message">{regError}</div>}
              {regSuccess && <div className="success-message">{regSuccess}</div>}

              <form onSubmit={handleRegister}>
                <label>Full Name</label>
                <input
                  type="text"
                  placeholder="Full Name"
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                />

                <label>Email</label>
                <input
                  type="email"
                  placeholder="Email"
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                />

                <label>Password</label>
                <input
                  type="password"
                  placeholder="Password"
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                />

                <label>Confirm Password</label>
                <input
                  type="password"
                  placeholder="Confirm Password"
                  value={regConfirmPassword}
                  onChange={(e) => setRegConfirmPassword(e.target.value)}
                />

                <button type="submit" className="login-btn">
                  Create Account
                </button>
              </form>

              <button
                type="button"
                className="register-link"
                onClick={() => toggleAuthMode(false)}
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
                onClick={() => toggleAuthMode(true)}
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