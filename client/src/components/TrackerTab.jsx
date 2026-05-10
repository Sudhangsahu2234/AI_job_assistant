import { useState, useRef } from "react";

const COLS = ["Applied", "Interview", "Offer", "Rejected"];
const COL_COLORS = {
  Applied: "badge-blue",
  Interview: "badge-amber",
  Offer: "badge-green",
  Rejected: "badge-red",
};
const COL_ICONS = {
  Applied: "ti-send",
  Interview: "ti-message-circle",
  Offer: "ti-star",
  Rejected: "ti-x",
};

function formatDate(d) {
  return new Date(d).toLocaleDateString("en-IN", { month: "short", day: "numeric" });
}

export default function TrackerTab() {
  const [apps, setApps] = useState([
    { id: 1, title: "Software Engineer", company: "TechCorp India", status: "Applied", date: Date.now() - 172800000, notes: "" },
    { id: 2, title: "Backend Developer", company: "StartupXYZ", status: "Interview", date: Date.now() - 432000000, notes: "Round 1 on May 15" },
  ]);
  const [adding, setAdding] = useState(null);
  const [form, setForm] = useState({ title: "", company: "", notes: "" });
  const [expanded, setExpanded] = useState(null);
  const nextId = useRef(100);

  const addApp = (status) => {
    if (!form.title.trim()) return;
    setApps((a) => [
      ...a,
      {
        id: nextId.current++,
        title: form.title,
        company: form.company,
        notes: form.notes,
        status,
        date: Date.now(),
      },
    ]);
    setForm({ title: "", company: "", notes: "" });
    setAdding(null);
  };

  const move = (id, status) => setApps((a) => a.map((x) => (x.id === id ? { ...x, status } : x)));
  const remove = (id) => setApps((a) => a.filter((x) => x.id !== id));
  const updateNotes = (id, notes) => setApps((a) => a.map((x) => (x.id === id ? { ...x, notes } : x)));

  const stats = {
    total: apps.length,
    applied: apps.filter((a) => a.status === "Applied").length,
    interview: apps.filter((a) => a.status === "Interview").length,
    offer: apps.filter((a) => a.status === "Offer").length,
  };

  return (
    <div>
      {/* Stats row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8, marginBottom: 16 }}>
        {[
          { label: "Total", value: stats.total, icon: "ti-briefcase" },
          { label: "Applied", value: stats.applied, icon: "ti-send" },
          { label: "Interviews", value: stats.interview, icon: "ti-message-circle" },
          { label: "Offers", value: stats.offer, icon: "ti-star" },
        ].map((s) => (
          <div
            key={s.label}
            style={{
              background: "var(--bg-card)",
              border: "0.5px solid var(--border)",
              borderRadius: "var(--radius-md)",
              padding: "12px",
              textAlign: "center",
            }}
          >
            <i className={`ti ${s.icon}`} style={{ fontSize: 18, color: "var(--text-muted)", display: "block", marginBottom: 4 }} aria-hidden="true" />
            <div style={{ fontSize: 22, fontWeight: 600, color: "var(--text)" }}>{s.value}</div>
            <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Kanban */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
        {COLS.map((col) => {
          const colApps = apps.filter((a) => a.status === col);
          return (
            <div
              key={col}
              style={{
                background: "var(--bg-card)",
                border: "0.5px solid var(--border)",
                borderRadius: "var(--radius-lg)",
                padding: 10,
                minHeight: 200,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
                <span className={`badge ${COL_COLORS[col]}`}>
                  <i className={`ti ${COL_ICONS[col]}`} style={{ fontSize: 11 }} aria-hidden="true" />
                  {col}
                </span>
                <span style={{ fontSize: 11, fontWeight: 600, color: "var(--text-muted)" }}>{colApps.length}</span>
              </div>

              {colApps.map((app) => (
                <div
                  key={app.id}
                  style={{
                    background: "var(--bg-raised)",
                    border: "0.5px solid var(--border)",
                    borderRadius: "var(--radius-sm)",
                    padding: "8px 10px",
                    marginBottom: 6,
                    position: "relative",
                  }}
                >
                  <div style={{ paddingRight: 20 }}>
                    <div style={{ fontSize: 13, fontWeight: 500, color: "var(--text)", lineHeight: 1.3 }}>{app.title}</div>
                    <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 2 }}>
                      <i className="ti ti-building" style={{ fontSize: 10, marginRight: 2 }} aria-hidden="true" />
                      {app.company}
                    </div>
                    <div style={{ fontSize: 10, color: "var(--text-faint)", marginTop: 2 }}>
                      {formatDate(app.date)}
                    </div>
                  </div>

                  <button
                    onClick={() => remove(app.id)}
                    title="Remove"
                    style={{
                      position: "absolute", top: 6, right: 6,
                      background: "transparent", border: "none",
                      color: "var(--text-muted)", cursor: "pointer",
                      fontSize: 13, lineHeight: 1, opacity: 0.5,
                    }}
                  >
                    ×
                  </button>

                  {/* Expand for notes + move */}
                  <button
                    onClick={() => setExpanded(expanded === app.id ? null : app.id)}
                    style={{
                      marginTop: 6, background: "transparent", border: "none",
                      fontSize: 11, color: "var(--text-muted)", cursor: "pointer",
                      padding: 0, display: "flex", alignItems: "center", gap: 3,
                    }}
                  >
                    <i className={`ti ti-chevron-${expanded === app.id ? "up" : "down"}`} style={{ fontSize: 11 }} aria-hidden="true" />
                    {expanded === app.id ? "less" : "more"}
                  </button>

                  {expanded === app.id && (
                    <div style={{ marginTop: 8, paddingTop: 8, borderTop: "0.5px solid var(--border)" }}>
                      <textarea
                        rows={2}
                        placeholder="Notes…"
                        value={app.notes}
                        onChange={(e) => updateNotes(app.id, e.target.value)}
                        style={{ fontSize: 11, marginBottom: 6 }}
                        onClick={(e) => e.stopPropagation()}
                      />
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 3 }}>
                        {COLS.filter((c) => c !== col).map((c) => (
                          <button
                            key={c}
                            className="btn btn-sm"
                            style={{ fontSize: 10, padding: "2px 6px" }}
                            onClick={() => move(app.id, c)}
                          >
                            → {c}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}

              {adding === col ? (
                <div style={{ marginTop: 4 }}>
                  <input
                    placeholder="Job title *"
                    value={form.title}
                    onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                    style={{ marginBottom: 4 }}
                    autoFocus
                  />
                  <input
                    placeholder="Company"
                    value={form.company}
                    onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))}
                    style={{ marginBottom: 4 }}
                    onKeyDown={(e) => e.key === "Enter" && addApp(col)}
                  />
                  <div style={{ display: "flex", gap: 4 }}>
                    <button className="btn btn-primary btn-sm" style={{ flex: 1 }} onClick={() => addApp(col)}>
                      Add
                    </button>
                    <button className="btn btn-sm" style={{ flex: 1 }} onClick={() => setAdding(null)}>
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => { setAdding(col); setForm({ title: "", company: "", notes: "" }); }}
                  style={{
                    width: "100%",
                    background: "transparent",
                    border: "0.5px dashed var(--border-md)",
                    borderRadius: "var(--radius-sm)",
                    padding: "6px",
                    fontSize: 12,
                    color: "var(--text-muted)",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 4,
                    marginTop: 2,
                  }}
                >
                  <i className="ti ti-plus" style={{ fontSize: 12 }} aria-hidden="true" /> Add
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
