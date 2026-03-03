import C from "../../constants/colors";
import { WORKFORCE } from "../../constants/data";

export default function WorkforceTable() {
  const totalActual = WORKFORCE.reduce((s, d) => s + d.totalA, 0);
  const totalPlan   = WORKFORCE.reduce((s, d) => s + d.totalP, 0);

  return (
    <div style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: 12, overflow: "hidden", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
      
      <div style={{ borderBottom: `1px solid ${C.border}`, padding: "12px 20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <h2 style={{ color: C.navy, fontWeight: 900, fontSize: 13, textTransform: "uppercase", letterSpacing: "0.1em", margin: 0 }}>
          👷 Workforce — Shift A
        </h2>
        <span style={{ background: "#EEF1F8", color: C.navy, fontSize: 11, fontWeight: 700, padding: "4px 12px", borderRadius: 20 }}>
          Present: {totalActual} / {totalPlan} · {Math.round((totalActual / totalPlan) * 100)}%
        </span>
      </div>

      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr style={{ background: C.bgGray }}>
              {["Department", "LL", "Process", "Inspector", "MH", "Total", "Attendance"].map(h => (
                <th key={h} style={{
                  color: C.textGray,
                  textAlign: "left",
                  padding: "8px 16px",
                  fontSize: 10,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {WORKFORCE.map((d, i) => (
              <tr key={d.dept} style={{ background: i % 2 === 0 ? C.white : C.bgGray }}>
                <td style={{ padding: "10px 16px", color: C.navy, fontWeight: 700 }}>{d.dept}</td>
                <td style={{ padding: "10px 16px", color: C.textMid }}>{d.llA}<span style={{ color: C.border }}>/{d.llP}</span></td>
                <td style={{ padding: "10px 16px", color: C.textMid }}>{d.procA}<span style={{ color: C.border }}>/{d.procP}</span></td>
                <td style={{ padding: "10px 16px", color: C.textMid }}>{d.inspA}<span style={{ color: C.border }}>/{d.inspP}</span></td>
                <td style={{ padding: "10px 16px", color: C.textMid }}>{d.mhA}<span style={{ color: C.border }}>/{d.mhP}</span></td>
                <td style={{ padding: "10px 16px", color: C.navy, fontWeight: 800 }}>
                  {d.totalA}<span style={{ color: C.border, fontWeight: 400 }}>/{d.totalP}</span>
                </td>
                <td style={{ padding: "10px 16px" }}>
                  <span style={{
                    background: d.rateA >= 95 ? "#E6F4ED" : d.rateA >= 80 ? "#FEF3C7" : "#FDECEA",
                    color:      d.rateA >= 95 ? "#1A7A4A" : d.rateA >= 80 ? "#B7791F" : "#C0392B",
                    fontSize: 11, fontWeight: 800, padding: "3px 10px", borderRadius: 20,
                  }}>
                    {d.rateA}%
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}