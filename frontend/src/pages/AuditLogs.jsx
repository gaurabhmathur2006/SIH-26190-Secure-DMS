function AuditLogs() {
  const logs = [
    {
      user: "Admin",
      action: "Document Upload",
      document: "Sample FIR Document.pdf",
      status: "Success",
      time: "2026-09-10 10:30 AM"
    },
    {
      user: "Reviewer",
      action: "Document Viewed",
      document: "Sample FIR Document.pdf",
      status: "Success",
      time: "2026-09-10 11:15 AM"
    },
  ];

  return (
    <div className="page-content">
      <h1>Audit Logs</h1>

      <div className="audit-list">
        {logs.map((log, index) => (
          <div className="audit-row" key={index}>
            <div>
              <strong>{log.action}</strong>
              <p style={{ fontSize: "12px", color: "#666" }}>{log.time}</p>
            </div>
            <span><strong>User:</strong> {log.user}</span>
            <span><strong>Doc:</strong> {log.document}</span>
            <span style={{ color: "green", fontWeight: "bold" }}>{log.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AuditLogs;