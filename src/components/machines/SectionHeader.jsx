import C from "../../constants/colors";

export default function SectionHeader({ title, machines }) {
  const running   = machines.filter(m => m.status === "Running/Operating").length;
  const breakdown = machines.filter(m => m.status === "Breakdown").length;
  const idle      = machines.filter(m => ["Shutdown / Offline", "Idle / Waiting"].includes(m.status)).length;

  return (
    <div style={{
      display: "flex",
      flexWrap: "wrap",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 8,
      marginBottom: 16,
    }}>
      <h2 style={{
        color: C.navy,
        fontWeight: 900,
        fontSize: 13,
        textTransform: "uppercase",
        letterSpacing: "0.12em",
        margin: 0,
      }}>
        {title}
      </h2>
      <div style={{ display: "flex", gap: 8 }}>
        {[
          { label: `✓ ${running} Running`,    bg: "#E6F4ED", color: "#1A7A4A" },
          { label: `✗ ${breakdown} Breakdown`, bg: "#FDECEA", color: "#C0392B" },
          { label: `○ ${idle} Idle/Off`,       bg: C.bgGray,  color: C.textGray },
        ].map(b => (
          <span key={b.label} style={{
            background: b.bg,
            color: b.color,
            fontSize: 11,
            fontWeight: 700,
            padding: "3px 10px",
            borderRadius: 20,
          }}>
            {b.label}
          </span>
        ))}
      </div>
    </div>
  );
}