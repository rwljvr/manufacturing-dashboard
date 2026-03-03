import C from "../../constants/colors";
import { STATUS_CONFIG } from "../../constants/statusConfig";
import StatusBadge from "../common/StatusBadge";

export default function MachineCard({ m }) {
  const pct = m.plan > 0 ? Math.min(100, Math.round((m.actual / m.plan) * 100)) : 0;
  const isCritical = m.condition === "Critical Underperformance";
  const hasWarning = m.operator && !["Running", "No Schedule", "No planned", ""].includes(m.operator);
  const topColor = STATUS_CONFIG[m.status]?.color || C.textGray;

  return (
    <div style={{
      background: C.white,
      border: `1px solid ${isCritical ? "#C0392B40" : C.border}`,
      borderTop: `3px solid ${topColor}`,
      borderRadius: 12,
      padding: 16,
      display: "flex",
      flexDirection: "column",
      gap: 10,
      boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
    }}>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
        <div>
          <p style={{ color: C.navy, fontWeight: 800, fontSize: 14, margin: 0 }}>{m.id}</p>
          <p style={{ color: C.textGray, fontSize: 11, marginTop: 2 }}>{m.item || "—"}</p>
        </div>
        <StatusBadge status={m.status} />
      </div>

      <div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: C.textGray, marginBottom: 4 }}>
          <span>Output vs Plan</span>
          <b style={{ color: C.navy }}>{pct}%</b>
        </div>
        <div style={{ background: C.bgGray, height: 6, borderRadius: 4, overflow: "hidden" }}>
          <div style={{
            width: `${pct}%`,
            height: "100%",
            borderRadius: 4,
            background: pct >= 80 ? "#1A7A4A" : pct >= 50 ? "#B7791F" : "#C0392B",
          }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: C.textGray, marginTop: 4 }}>
          <span>Actual: <b style={{ color: C.navy }}>{m.actual.toLocaleString()}</b></span>
          <span>Plan: <b style={{ color: C.navy }}>{m.plan.toLocaleString()}</b></span>
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 8, borderTop: `1px solid ${C.border}` }}>
        <span style={{ color: C.textGray, fontSize: 11 }}>
          Downtime: <b style={{ color: C.navy }}>{m.downtime} min</b>
        </span>
        {isCritical && (
          <span style={{ background: "#FDECEA", color: "#C0392B", fontSize: 10, fontWeight: 800, padding: "2px 8px", borderRadius: 4 }}>
            ⚠ Critical
          </span>
        )}
      </div>

      {hasWarning && (
        <p style={{ background: "#FDECEA", color: "#C0392B", fontSize: 11, borderRadius: 6, padding: "4px 8px", margin: 0 }}>
          ⚠ {m.operator}
        </p>
      )}
    </div>
  );
}