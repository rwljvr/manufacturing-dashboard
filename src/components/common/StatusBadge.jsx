import { STATUS_CONFIG } from "../../constants/statusConfig";

export default function StatusBadge({ status }) {
  const cfg = STATUS_CONFIG[status] || STATUS_CONFIG["Shutdown / Offline"];
  return (
    <span
      style={{
        background: cfg.bg,
        color: cfg.color,
        border: `1px solid ${cfg.color}40`,
      }}
      className="inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full whitespace-nowrap"
    >
      <span
        style={{
          background: cfg.color,
          width: 6,
          height: 6,
          borderRadius: "50%",
          display: "inline-block",
        }}
      />
      {cfg.label}
    </span>
  );
}