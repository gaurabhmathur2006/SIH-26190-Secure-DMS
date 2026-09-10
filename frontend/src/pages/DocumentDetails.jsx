import { useState, useEffect } from "react";
import { getDocument } from "../api";

function DocumentDetails({ docId = "1" }) {
  const [document, setDocument] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchDoc() {
      try {
        setLoading(true);
        const data = await getDocument(docId);
        if (data && !data.error) {
          setDocument(data);
        } else {
          setError(data.message || "Document not found.");
        }
      } catch (err) {
        setError("Backend API unavailable for fetching details.");
      } finally {
        setLoading(false);
      }
    }

    fetchDoc();
  }, [docId]);

  if (loading) return <div>Loading document details...</div>;
  if (error) return <div style={{ color: "red" }}>{error}</div>;

  return (
    <div className="page-container">
      <h2>Document Details</h2>
      {document ? (
        <div>
          <h3>{document.title || document.filename}</h3>
          <p><strong>ID:</strong> {document.id}</p>
          <p><strong>Status:</strong> {document.status || "Processed"}</p>
          <p><strong>Extracted Text / Summary:</strong></p>
          <pre>{document.extractedText || document.content || "No text available."}</pre>
        </div>
      ) : (
        <p>No document selected.</p>
      )}
    </div>
  );
}

export default DocumentDetails;