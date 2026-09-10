import { useState } from "react";
import { searchDocuments } from "../api";

function Search() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (e) => {
    e.preventDefault();

    if (!query.trim()) {
      setError("Please enter a search term.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const data = await searchDocuments(query);

      if (Array.isArray(data)) {
        setResults(data);
      } else if (data.results) {
        setResults(data.results);
      } else {
        setResults([]);
        if (data.message) setError(data.message);
      }
    } catch (err) {
      setError("Backend search API unavailable.");
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <h2>Search Documents</h2>

      <form onSubmit={handleSearch} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Search by keyword, case ID, or tags..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ padding: "8px", width: "300px", marginRight: "10px" }}
        />
        <button type="submit" disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <div className="results-list">
        {results.length > 0 ? (
          results.map((doc, index) => (
            <div key={doc.id || index} style={{ borderBottom: "1px solid #ccc", padding: "10px 0" }}>
              <h4>{doc.title || doc.filename || `Document #${doc.id}`}</h4>
              <p>{doc.summary || doc.description || "No preview available"}</p>
            </div>
          ))
        ) : (
          !loading && <p>No documents found.</p>
        )}
      </div>
    </div>
  );
}

export default Search;