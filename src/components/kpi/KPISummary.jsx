import C from "../../constants/colors";

export default function KPISummary({ allMachines }) {
  const running     = allMachines.filter(m => m.status === "Running/Operating").length;
  const breakdown   = allMachines.filter(m => m.status === "Breakdown").length;
  const idle        = allMachines.filter(m => ["Shutdown / Offline", "Idle / Waiting"].includes(m.status)).length;
  const totalPlan   = allMachines.reduce((s, m) => s + m.plan, 0);
  const totalActual = allMachines.reduce((s, m) => s + m.actual, 0);
  const overallPct  = totalPlan > 0 ? Math.round((totalActual / totalPlan) * 100) : 0;
  const utilization = Math.round((running / allMachines.length) * 100);

  const kpis = [
    { label: "Machine Utilization", value: `${utilization}%`, sub: `${running} of ${allMachines.length} running`, accent: "#1A7A4A", bg: "#E6F4ED" },
    { label: "Breakdowns",          value: breakdown,          sub: "machines down",                               accent: "#C0392B", bg: "#FDECEA" },
    { label: "Idle / Offline",      value: idle,               sub: "not producing",                               accent: "#B7791F", bg: "#FEF3C7" },
    { label: "Production vs Plan",  value: `${overallPct}%`,   sub: `${totalActual.toLocaleString()} / ${totalPlan.toLocaleString()}`, accent: C.navy, bg: "#EEF1F8" },
  ];

  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
      gap: 12,
      marginBottom: 24,
    }}>
      {kpis.map(k => (
        <div key={k.label} style={{
          background: k.bg,
          border: `1px solid ${k.accent}20`,
          borderRadius: 12,
          padding: 16,
          boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
        }}>
          <p style={{ color: C.textGray, fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", margin: 0 }}>
            {k.label}
          </p>
          <p style={{ color: k.accent, fontSize: 28, fontWeight: 900, margin: "4px 0 2px" }}>
            {k.value}
          </p>
          <p style={{ color: C.textGray, fontSize: 11, margin: 0 }}>
            {k.sub}
          </p>
        </div>
      ))}
    </div>
  );
}