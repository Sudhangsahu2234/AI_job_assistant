import { useState } from "react";
import { callClaude } from "../api";

export default function SearchTab({ profile }) {
  const [role, setRole] = useState(profile.roles.split(",")[0]?.trim() || "");
  const [loc, setLoc] = useState(profile.location || "India");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState("");

  const search = async () => {
    if (!role.trim()) return;
    setLoading(true);
    setError("");
    setResults([]);
    setSelected(null);

    try {
      const prompt = `Search the web for current job openings for "${role}" in "${loc}". Find 6 real, active job listings from LinkedIn, Naukri, Indeed, or company career pages.

Return ONLY a valid JSON array with no extra text. Each item must have:
- title (string): job title
- company (string): company name
- location (string): city/remote
- type (string): Full-time / Remote / Hybrid / Contract
- snippet (string): 1-2 sentence description of the role
- url (string): direct link to the job posting

Example format:
[{"title":"Software Engineer","company":"Acme Corp","location":"Bangalore","type":"Hybrid","snippet":"Build backend APIs.","url":"https://..."}]`;

      const text = await callClaude([{ role: "user", content: prompt }], true);

      const start = text.indexOf("[");
      const end = text.lastIndexOf("]");
      if (start === -1 || end === -1) throw new Error("Could not parse job results.");

      const jobs = JSON.parse(text.slice(start, end + 1));
      setResults(jobs);
    } catch (e) {
      setError(e.message || "Search failed. Please try again.");
    }
    setLoading(false);
  };

  return (
    <div>
      <div className="card">
        <p className="section-label">Live job search</p>
        <div className="row-2">
          <div className="form-group">
            <label>Job title / role</label>
            <input
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="Software Engineer"
              onKeyDown={(e) => e.key === "Enter" && search()}
            />
          </div>
          <div className="form-group">
            <label>Location</label>
            <input
              value={loc}
              onChange={(e) => setLoc(e.target.value)}
              placeholder="Bangalore / Remote"
              onKeyDown={(e) => e.key === "Enter" && search()}
            />
          </div>
        </div>
        <button className="btn btn-primary" onClick={search} disabled={loading || !role.trim()}>
          {loading ? null : <i className="ti ti-search" aria-hidden="true" />}
          {loading ? "Searching live jobs…" : "Search Jobs"}
        </button>
      </div>

      {loading && (
        <div className="loading">
          <div className="dot" /><div className="dot" /><div className="dot" />
          Scanning LinkedIn, Naukri, Indeed…
        </div>
      )}

      {error && (
        <div className="error-text">
          <i className="ti ti-alert-circle" aria-hidden="true" /> {error}
        </div>
      )}

      {results.length > 0 && (
        <div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
            <p className="section-label" style={{ margin: 0 }}>{results.length} jobs found</p>
            <span style={{ fontSize: 12, color: "var(--text-muted)" }}>Click a job to expand</span>
          </div>

          {results.map((job, i) => (
            <div
              key={i}
              className="card"
              style={{
                cursor: "pointer",
                borderColor: selected === i ? "var(--amber)" : "var(--border)",
                transition: "border-color 0.15s",
                marginBottom: 8,
              }}
              onClick={() => setSelected(selected === i ? null : i)}
            >
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                    <span style={{ fontSize: 14, fontWeight: 500, color: "var(--text)" }}>{job.title}</span>
                    {job.type && <span className="badge badge-amber">{job.type}</span>}
                  </div>
                  <div style={{ display: "flex", gap: 12, flexWrap: "wrap", fontSize: 12, color: "var(--text-muted)", marginBottom: 6 }}>
                    <span><i className="ti ti-building" style={{ fontSize: 12, marginRight: 3 }} aria-hidden="true" />{job.company}</span>
                    <span><i className="ti ti-map-pin" style={{ fontSize: 12, marginRight: 3 }} aria-hidden="true" />{job.location}</span>
                  </div>
                  <p style={{ fontSize: 13, color: "var(--text-muted)", lineHeight: 1.5 }}>{job.snippet}</p>
                </div>
                <i
                  className={`ti ti-chevron-${selected === i ? "up" : "down"}`}
                  style={{ fontSize: 16, color: "var(--text-muted)", flexShrink: 0 }}
                  aria-hidden="true"
                />
              </div>

              {selected === i && (
                <div style={{ marginTop: 12, paddingTop: 12, borderTop: "0.5px solid var(--border)", display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {job.url && (
                    <a
                      href={job.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sm"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <i className="ti ti-external-link" style={{ fontSize: 12 }} aria-hidden="true" /> View Job
                    </a>
                  )}
                  <button
                    className="btn btn-sm btn-primary"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigator.clipboard.writeText(
                        `Title: ${job.title}\nCompany: ${job.company}\nLocation: ${job.location}\n\nSnippet: ${job.snippet}\n\nURL: ${job.url}`
                      );
                    }}
                  >
                    <i className="ti ti-copy" style={{ fontSize: 12 }} aria-hidden="true" /> Copy details
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
