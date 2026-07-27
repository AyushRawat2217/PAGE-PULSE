import "./App.css";
import { useState } from "react";
import axios from "axios";

function App() {
  const [url, setUrl] = useState("");
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const analyzePage = async () => {
    if (!url.trim()) {
      setError("Please enter a valid URL.");
      setReport(null);
      return;
    }

    try {
      setLoading(true);
      setError("");
      setReport(null);

     const API = import.meta.env.VITE_API_URL;

const response = await axios.get(
`${API}/api/audit?url=${encodeURIComponent(url)}`
);

      setReport(response.data);
    } catch (err) {
      if (err.response) {
        setError(err.response.data.error);
      } else {
        setError("Unable to connect to backend.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">

      <h1 className="title">📄 Page Pulse</h1>

      <div className="input-box">

        <input
          type="text"
          placeholder="Enter website URL..."
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />

        <button
          onClick={analyzePage}
          disabled={loading}
        >
          {loading ? "Analyzing..." : "Analyze"}
        </button>

      </div>

      {error && (
        <div className="error">
          {error}
        </div>
      )}

      {report && (

        <div className="report">

          <h2>Audit Report</h2>

          <div className="row">
            <span className="label">URL</span>
            <span className="value">{report.url}</span>
          </div>

          <div className="row">
            <span className="label">HTTP Status</span>
            <span className="value">{report.status}</span>
          </div>

          <div className="row">
            <span className="label">Response Time</span>
            <span className="value">{report.responseTime} ms</span>
          </div>

          <div className="row">
            <span className="label">Page Title</span>
            <span className="value">{report.title || "N/A"}</span>
          </div>

          <div className="row">
            <span className="label">Meta Description</span>
            <span className="value">
              {report.metaDescription || "Not Found"}
            </span>
          </div>

          <div className="row">
            <span className="label">H1 Count</span>
            <span className="value">{report.h1Count}</span>
          </div>

          <div className="row">
            <span className="label">Images Missing Alt</span>
            <span className="value">
              {report.imagesMissingAlt}
            </span>
          </div>

          <div className="row">
            <span className="label">Approximate Word Count</span>
            <span className="value">{report.wordCount}</span>
          </div>

        </div>

      )}

      <footer>
        <a
          href="https://digitalheroesco.com"
          target="_blank"
          rel="noreferrer"
        >
          Built for Digital Heroes Training Task
        </a>
      </footer>

    </div>
  );
}

export default App;