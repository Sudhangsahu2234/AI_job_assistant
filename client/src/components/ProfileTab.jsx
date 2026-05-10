import { useState } from "react";

function SkillTags({ skills, onRemove, onAdd }) {
  const [val, setVal] = useState("");

  const add = () => {
    const trimmed = val.trim();
    if (trimmed && !skills.includes(trimmed)) {
      onAdd(trimmed);
      setVal("");
    }
  };

  return (
    <div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 8 }}>
        {skills.map((s, i) => (
          <span
            key={i}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 4,
              background: "var(--bg-raised)",
              border: "0.5px solid var(--border)",
              borderRadius: 20,
              padding: "3px 10px",
              fontSize: 13,
              color: "var(--text)",
            }}
          >
            {s}
            <button
              onClick={() => onRemove(i)}
              style={{
                border: "none",
                background: "transparent",
                color: "var(--text-muted)",
                cursor: "pointer",
                fontSize: 14,
                lineHeight: 1,
                padding: 0,
              }}
              title="Remove"
            >
              ×
            </button>
          </span>
        ))}
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <input
          style={{ marginBottom: 0 }}
          placeholder="Add a skill and press Enter…"
          value={val}
          onChange={(e) => setVal(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && add()}
        />
        <button className="btn btn-sm" onClick={add} style={{ flexShrink: 0 }}>
          <i className="ti ti-plus" aria-hidden="true" /> Add
        </button>
      </div>
    </div>
  );
}

export default function ProfileTab({ profile, setProfile }) {
  const up = (k, v) => setProfile((p) => ({ ...p, [k]: v }));

  return (
    <div>
      <div className="card">
        <p className="section-label">Personal info</p>
        <div className="row-2">
          <div className="form-group">
            <label>Full name</label>
            <input value={profile.name} onChange={(e) => up("name", e.target.value)} placeholder="Ravi Kumar" />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input value={profile.email} onChange={(e) => up("email", e.target.value)} placeholder="ravi@email.com" />
          </div>
        </div>
        <div className="row-2">
          <div className="form-group">
            <label>Phone</label>
            <input value={profile.phone} onChange={(e) => up("phone", e.target.value)} placeholder="+91 98765 43210" />
          </div>
          <div className="form-group">
            <label>Location</label>
            <input value={profile.location} onChange={(e) => up("location", e.target.value)} placeholder="Raipur, India" />
          </div>
        </div>
        <div className="form-group">
          <label>LinkedIn / Portfolio URL</label>
          <input value={profile.linkedin} onChange={(e) => up("linkedin", e.target.value)} placeholder="linkedin.com/in/yourname" />
        </div>
      </div>

      <div className="card">
        <p className="section-label">Target roles</p>
        <div className="form-group">
          <label>Desired job titles (comma separated)</label>
          <input value={profile.roles} onChange={(e) => up("roles", e.target.value)} placeholder="Software Engineer, Backend Developer, SDE-2" />
        </div>
        <div className="form-group">
          <label>Target industries / companies</label>
          <input value={profile.industries} onChange={(e) => up("industries", e.target.value)} placeholder="Fintech, SaaS, IT Services" />
        </div>
        <div className="row-2">
          <div className="form-group">
            <label>Experience</label>
            <select value={profile.experience} onChange={(e) => up("experience", e.target.value)}>
              {["0-1", "1-3", "3-5", "5-10", "10+"].map((o) => (
                <option key={o} value={o}>{o} years</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Work preference</label>
            <select value={profile.workmode} onChange={(e) => up("workmode", e.target.value)}>
              {["Any", "Remote", "Hybrid", "On-site"].map((o) => (
                <option key={o} value={o}>{o}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="card">
        <p className="section-label">Skills</p>
        <SkillTags
          skills={profile.skills}
          onRemove={(i) => up("skills", profile.skills.filter((_, j) => j !== i))}
          onAdd={(s) => up("skills", [...profile.skills, s])}
        />
      </div>

      <div className="card">
        <p className="section-label">Resume / Experience summary</p>
        <p style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 8, display: "flex", alignItems: "flex-start", gap: 5 }}>
          <i className="ti ti-info-circle" style={{ fontSize: 14, flexShrink: 0 }} aria-hidden="true" />
          Paste your resume text here. The AI uses this to tailor your applications.
        </p>
        <textarea
          rows={9}
          value={profile.resume}
          onChange={(e) => up("resume", e.target.value)}
          placeholder={"Paste your full resume or work history here…\n\nExample:\nSoftware Engineer with 3 years of experience in Python, Node.js, React.\nAt XYZ Corp I built microservices that handled 1M+ daily requests.\nEducation: B.Tech Computer Science, NIT Raipur (2021)"}
        />
      </div>
    </div>
  );
}
