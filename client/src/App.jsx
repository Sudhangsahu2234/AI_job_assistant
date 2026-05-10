import { useState } from "react";
import ProfileTab from "./components/ProfileTab";
import SearchTab from "./components/SearchTab";
import TailorTab from "./components/TailorTab";
import TrackerTab from "./components/TrackerTab";

const TABS = [
  { id: "profile", label: "Profile", icon: "ti-user" },
  { id: "search", label: "Find Jobs", icon: "ti-search" },
  { id: "tailor", label: "Tailor", icon: "ti-file-text" },
  { id: "tracker", label: "Tracker", icon: "ti-layout-kanban" },
];

const DEFAULT_PROFILE = {
  name: "",
  email: "",
  phone: "",
  location: "Raipur, India",
  linkedin: "",
  roles: "Software Engineer",
  industries: "",
  experience: "1-3",
  workmode: "Any",
  skills: ["Python", "JavaScript", "React"],
  resume: "",
};

export default function App() {
  const [tab, setTab] = useState("profile");
  const [profile, setProfile] = useState(DEFAULT_PROFILE);

  const panels = {
    profile: <ProfileTab profile={profile} setProfile={setProfile} />,
    search: <SearchTab profile={profile} />,
    tailor: <TailorTab profile={profile} />,
    tracker: <TrackerTab />,
  };

  const profileComplete = profile.name && profile.resume;

  return (
    <div
      style={{
        maxWidth: 860,
        margin: "0 auto",
        padding: "2rem 1.5rem",
        minHeight: "100vh",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "2rem",
          paddingBottom: "1rem",
          borderBottom: "0.5px solid var(--border)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              width: 40,
              height: 40,
              background: "var(--amber)",
              borderRadius: 10,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontWeight: 700,
              fontSize: 15,
              flexShrink: 0,
            }}
          >
            JA
          </div>
          <div>
            <h1 style={{ fontSize: 18, fontWeight: 600, color: "var(--text)", letterSpacing: "-0.01em" }}>
              Job Application Agent
            </h1>
            <p style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 1 }}>
              AI-powered search · Resume tailoring · Application tracker
            </p>
          </div>
        </div>

        {!profileComplete && tab !== "profile" && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              background: "#2a1c00",
              border: "0.5px solid var(--amber)",
              borderRadius: 8,
              padding: "6px 12px",
              fontSize: 12,
              color: "var(--amber-mid)",
              cursor: "pointer",
            }}
            onClick={() => setTab("profile")}
          >
            <i className="ti ti-alert-triangle" style={{ fontSize: 13 }} aria-hidden="true" />
            Complete your profile first
          </div>
        )}
      </div>

      {/* Tabs */}
      <div
        style={{
          display: "flex",
          gap: 4,
          marginBottom: "1.5rem",
          background: "var(--bg-card)",
          border: "0.5px solid var(--border)",
          borderRadius: 10,
          padding: 4,
        }}
      >
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            style={{
              flex: 1,
              padding: "9px 8px",
              borderRadius: 7,
              border: tab === t.id ? "0.5px solid var(--border-md)" : "0.5px solid transparent",
              background: tab === t.id ? "var(--bg-raised)" : "transparent",
              color: tab === t.id ? "var(--text)" : "var(--text-muted)",
              fontSize: 13,
              fontWeight: tab === t.id ? 500 : 400,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
              transition: "all 0.15s",
            }}
          >
            <i className={`ti ${t.icon}`} style={{ fontSize: 15 }} aria-hidden="true" />
            {t.label}
          </button>
        ))}
      </div>

      {/* Content */}
      {panels[tab]}

      {/* Footer */}
      <div
        style={{
          marginTop: "2rem",
          paddingTop: "1rem",
          borderTop: "0.5px solid var(--border)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <span style={{ fontSize: 12, color: "var(--text-faint)" }}>
          Powered by Claude API · Your data stays local
        </span>
        <span style={{ fontSize: 12, color: "var(--text-faint)" }}>
          {profile.name ? `Logged in as ${profile.name}` : "Set up your profile to begin"}
        </span>
      </div>
    </div>
  );
}
