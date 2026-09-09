import { useState } from "react";

function Cases({ onOpenCase }) {
  const [showForm, setShowForm] = useState(false);

  const cases = [
    {
      id: "CASE-001",
      title: "Cyber Fraud Investigation",
      description: "Investigation related to suspicious digital transactions.",
      status: "Active",
      officer: "Investigator"
    },
    {
      id: "CASE-002",
      title: "Digital Evidence Analysis",
      description: "Analysis and verification of digital evidence documents.",
      status: "Closed",
      officer: "Forensic Officer"
    },
    {
      id: "CASE-003",
      title: "Document Integrity Investigation",
      description: "Verification of document hashes and forensic records.",
      status: "Active",
      officer: "Investigator"
    }
  ];

  return (
    <div className="cases-page">
      <div className="page-header">
        <div>
          <h1>Cases</h1>
          <p>Manage and monitor investigation cases</p>
        </div>
        <button
          className="primary-btn"
          onClick={() => setShowForm(!showForm)}
        >
          + Create New Case
        </button>
      </div>

      {showForm && (
        <div className="case-form">
          <h2>Create New Case</h2>
          <input placeholder="Case Title" />
          <textarea placeholder="Case Description" />
          <input placeholder="Officer Name" />
          <select>
            <option>Active</option>
            <option>Closed</option>
          </select>
          <button
            className="primary-btn"
            onClick={() => setShowForm(false)}
          >
            Create Case
          </button>
        </div>
      )}

      <div className="cases-list">
        {cases.map((caseItem) => (
          <div
            className="case-card"
            key={caseItem.id}
            onClick={() => onOpenCase(caseItem)}
          >
            <div>
              <h2>{caseItem.id}</h2>
              <h3>{caseItem.title}</h3>
              <p>{caseItem.description}</p>
              <small>Officer: {caseItem.officer}</small>
            </div>
            <span
              className={
                caseItem.status === "Active"
                  ? "status active"
                  : "status closed"
              }
            >
              {caseItem.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Cases;