import { useState, useEffect } from "react";
import C from "../../constants/colors";

export default function Header({ tab, setTab, lastSync, onRefresh }) {
  const [time, setTime] = useState(new Date().toLocaleTimeString());
  const tabs = ["ICM", "KMD", "VANDAM", "WORKFORCE"];

  useEffect(() => {
    const t = setInterval(() => setTime(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{
      background: C.navy,
      borderBottom: `3px solid ${C.red}`,
      position: "sticky",
      top: 0,
      zIndex: 20,
      boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
    }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "12px 20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        
        {/* Logo + Title */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ background: C.red, borderRadius: 8, width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ color: "white", fontWeight: 900, fontSize: 14 }}>G</span>
          </div>
          <div>
            <p style={{ color: "white", fontWeight: 900, fontSize: 15, margin: 0 }}>Glades International</p>
            <p style={{ color: "#94A3B8", fontSize: 11, margin: 0 }}>Manufacturing Dashboard · PLANT 1</p>
          </div>
        </div>

        {/* Right side */}
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ textAlign: "right" }}>
            <p style={{ color: "#94A3B8", fontSize: 10, margin: 0 }}>Last synced</p>
            <p style={{ color: "#FEF3C7", fontSize: 11, fontWeight: 600, margin: 0 }}>{lastSync}</p>
          </div>
          <div style={{ textAlign: "right" }}>
            <p style={{ color: "#94A3B8", fontSize: 10, margin: 0 }}>Live Time</p>
            <p style={{ color: "white", fontWeight: 900, fontSize: 13, margin: 0 }}>{time}</p>
          </div>
          <button onClick={onRefresh} style={{
            background: C.red,
            color: "white",
            border: "none",
            borderRadius: 8,
            padding: "8px 16px",
            fontWeight: 700,
            fontSize: 12,
            cursor: "pointer",
          }}>
            ↻ Refresh
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 20px 8px", display: "flex", gap: 4 }}>
        {tabs.map(t => (
          <button key={t} onClick={() => setTab(t)} style={{
            background: tab === t ? C.red : "transparent",
            color: tab === t ? "white" : "#94A3B8",
            border: "none",
            borderRadius: 8,
            padding: "6px 20px",
            fontSize: 13,
            fontWeight: 700,
            cursor: "pointer",
          }}>
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}