import { useState } from "react";
import { callClaude } from "../api";

export default function TailorTab({ profile }) {
  const [jd, setJd] = useState("");
  const [subTab, setSubTab] = useState("resume");
  const [resumeOut, setResumeOut] = useState("");
  const [coverOut, setCoverOut] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  const profileContext = `
Name: ${profile.name || "Not set"}
Email: ${profile.email || "Not set"}
Phone: ${profile.phone || "Not set"}
Location: ${profile.location || "Not set"}
LinkedIn: ${profile.linkedin || "Not set"}
Experience: ${profile.experience} years
Work preference: ${profile.workmode}
Skills: ${profile.skills.join(", ") || "Not set"}
Target roles: ${profile.roles || "Not set"}

Resume / Background:
${profile.resume || "No resume provided. Generate based on the skills and experience listed above."}
`.trim();

  const generate = async () => {
    if (!jd.trim()) return;
    setLoading(true);
    setError("");
    setResumeOut("");
    setCoverOut("");

    try {
      const [resume, cover] = await Promise.all([
        callClaude([
          {
            role: "user",
            content: `You are an expert resume writer and ATS optimization specialist.

MY PROFILE:
${profileContext}

JOB DESCRIPTION:
${jd}

Write a professional, ATS-optimized resume tailored specifically for this job. Requirements:
- Match keywords from the job description naturally
- Use strong action verbs and quantify achievements
- Include: Professional Summary, Technical Skills, Work Experience, Education, Projects (if relevant)
- Format cleanly with clear section headers using === or --- dividers
- Keep it concise but impactful (fit on 1-2 pages)
- Tailor the summary directly to this specific role`,
          },
        ]),
        callClaude([
          {
            role: "user",
            content: `You are an expert cover letter writer.

MY PROFILE:
${profileContext}

JOB DESCRIPTION:
${jd}

Write a compelling, personalized cover letter for this job. Requirements:
- 3 focused paragraphs only
- Para 1: Strong hook — why THIS role at THIS company excites me
- Para 2: Specific experience and skills that match their requirements (with concrete examples)
- Para 3: Enthusiasm, cultural fit, and clear call to action
- Professional but human tone — not robotic
- Address to "Hiring Manager" if no name given
- End with: "Sincerely, ${profile.name || "[Your Name]"}"`,
          },
        ]),
      ]);

      setResumeOut(resume);
      setCoverOut(cover);
    } catch (e) {
      setError(e.message || "Generation failed. Check your API key and try again.");
    }
    setLoading(false);
  };

  const activeOutput = subTab === "resume" ? resumeOut : coverOut;

  const copy = async () => {
    if (!activeOutput) return;
    await navigator.clipboard.writeText(activeOutput).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div>
      <div className="card">
        <p className="section-label">Paste job description</p>
        {!profile.resume && (
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: 6,
              background: "var(--bg-raised)",
              border: "0.5px solid var(--border-md)",
              borderRadius: "var(--radius-sm)",
              padding: "8px 12px",
              marginBottom: 10,
              fontSize: 12,
              color: "var(--text-muted)",
            }}
          >
            <i className="ti ti-alert-triangle" style={{ fontSize: 14, flexShrink: 0, color: "var(--amber-mid)" }} aria-hidden="true" />
            Add your resume in the Profile tab for best results. The AI will still generate based on your skills.
          </div>
        )}
        <textarea
          rows={7}
          value={jd}
          onChange={(e) => setJd(e.target.value)}
          placeholder={"Paste the full job description here…\n\nTip: Copy from LinkedIn, Naukri, company careers page, or Indeed.\nThe more detail you include, the better the tailoring."}
        />
        <button
          className="btn btn-primary"
          style={{ marginTop: 4 }}
          onClick={generate}
          disabled={loading || !jd.trim()}
        >
          {loading ? null : <i className="ti ti-wand" aria-hidden="true" />}
          {loading ? "Generating resume & cover letter…" : "Generate Resume & Cover Letter"}
        </button>
      </div>

      {loading && (
        <div className="loading">
          <div className="dot" /><div className="dot" /><div className="dot" />
          AI crafting your tailored documents in parallel…
        </div>
      )}

      {error && (
        <div className="error-text">
          <i className="ti ti-alert-circle" aria-hidden="true" /> {error}
        </div>
      )}

      {(resumeOut || coverOut) && (
        <div className="card">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
            <div style={{ display: "flex", gap: 4 }}>
              {[
                { key: "resume", label: "Tailored Resume", icon: "ti-file-text" },
                { key: "cover", label: "Cover Letter", icon: "ti-mail" },
              ].map((t) => (
                <button
                  key={t.key}
                  onClick={() => setSubTab(t.key)}
                  style={{
                    background: "transparent",
                    border: "none",
                    padding: "6px 12px",
                    borderRadius: "var(--radius-sm)",
                    fontSize: 13,
                    fontWeight: subTab === t.key ? 500 : 400,
                    color: subTab === t.key ? "var(--text)" : "var(--text-muted)",
                    background: subTab === t.key ? "var(--bg-raised)" : "transparent",
                    display: "flex",
                    alignItems: "center",
                    gap: 5,
                    cursor: "pointer",
                  }}
                >
                  <i className={`ti ${t.icon}`} style={{ fontSize: 13 }} aria-hidden="true" />
                  {t.label}
                </button>
              ))}
            </div>
            <button className="btn btn-sm" onClick={copy} disabled={!activeOutput}>
              <i className={`ti ti-${copied ? "check" : "copy"}`} style={{ fontSize: 12 }} aria-hidden="true" />
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>

          <div className="ai-output">
            {activeOutput || (
              <span style={{ color: "var(--text-faint)" }}>
                {subTab === "resume" ? "Resume will appear here…" : "Cover letter will appear here…"}
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
