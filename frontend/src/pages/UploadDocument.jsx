import { useState } from "react";
import { uploadDocument } from "../api";

function UploadDocument() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
      setMessage("");
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();

    if (!selectedFile) {
      setMessage("Please select a file to upload.");
      setIsError(true);
      return;
    }

    try {
      setUploading(true);
      setMessage("");
      setIsError(false);

      const userId = "user123";
      const data = await uploadDocument(selectedFile, userId);

      if (data.success || data.id) {
        setMessage("Document uploaded successfully!");
        setIsError(false);
        setSelectedFile(null);
      } else {
        setMessage(data.message || "Upload failed.");
        setIsError(true);
      }
    } catch (error) {
      setMessage("Backend API not reachable. File ready for integration.");
      setIsError(true);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="page-container">
      <h2>Upload Document</h2>
      <p>Select a file to upload for processing and OCR extraction.</p>

      {message && (
        <div style={{ color: isError ? "red" : "green", marginBottom: "15px" }}>
          {message}
        </div>
      )}

      <form onSubmit={handleUpload}>
        <div style={{ marginBottom: "15px" }}>
          <input type="file" onChange={handleFileChange} disabled={uploading} />
        </div>

        <button type="submit" disabled={uploading} className="login-btn">
          {uploading ? "Uploading..." : "Upload File"}
        </button>
      </form>
    </div>
  );
}

export default UploadDocument;