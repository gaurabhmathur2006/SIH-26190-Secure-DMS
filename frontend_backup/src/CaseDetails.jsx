function CaseDetails({ caseData, onBack }) {
  if (!caseData) {
    return (
      <div className="placeholder-page">
        <h1>No Case Selected</h1>
        <button className="primary-btn" onClick={onBack}>
          Back to Cases
        </button>
      </div>
    );
  }

  return (
    <div className="case-details-page">
      <button className="back-btn" onClick={onBack}>
        ← Back to Cases
      </button>

      <div className="details-card">
        <div className="details-header">
          <div>
            <h1>{caseData.id}</h1>
            <h2>{caseData.title}</h2>
          </div>
          <span
            className={
              caseData.status === "Active"
                ? "status active"
                : "status closed"
            }
          >
            {caseData.status}
          </span>
        </div>
        <hr />
        <h3>Case Description</h3>
        <p>{caseData.description}</p>

        <h3>Assigned Officer</h3>
        <p>{caseData.officer}</p>

        <h3>Documents</h3>
        <div className="document-list">
          <div>Evidence_Report.pdf</div>
          <div>Investigation_Notes.pdf</div>
          <div>Digital_Evidence.jpg</div>
        </div>
      </div>
    </div>
  );
}

export default CaseDetails;