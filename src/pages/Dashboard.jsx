import { useState } from "react";
import C from "../constants/colors";
import { MACHINE_GROUPS, ICM_MACHINES, KMD_MACHINES, VANDAM_MACHINES } from "../constants/data";
import Header from "../components/layout/Header";
import KPISummary from "../components/kpi/KPISummary";
import SectionHeader from "../components/machines/SectionHeader";
import MachineCard from "../components/machines/MachineCard";
import WorkforceTable from "../components/workforce/WorkforceTable";

const ALL_MACHINES = [...ICM_MACHINES, ...KMD_MACHINES, ...VANDAM_MACHINES];

export default function Dashboard() {
  const [tab, setTab] = useState("ICM");
  const [lastSync, setLastSync] = useState("Mock data · Google Sheets not connected");

  const handleRefresh = () => {
    setLastSync("Refreshed at " + new Date().toLocaleTimeString());
  };

  return (
    <div style={{ background: C.bgGray, minHeight: "100vh", fontFamily: "Inter, system-ui, sans-serif" }}>
      
      <Header tab={tab} setTab={setTab} lastSync={lastSync} onRefresh={handleRefresh} />

      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "24px 20px" }}>

        {/* Info Banner */}
        <div style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: 8, padding: "8px 16px", marginBottom: 20, display: "flex", justifyContent: "space-between" }}>
          <span style={{ color: C.textGray, fontSize: 12 }}>
            📍 <b style={{ color: C.navy }}>PLANT 1</b> · Data as of <b style={{ color: C.navy }}>4:00 AM</b>
          </span>
          <span style={{ color: C.textGray, fontSize: 12 }}>
            Report time: <b style={{ color: C.navy }}>4:52 AM</b>
          </span>
        </div>

        {/* KPI Cards */}
        <KPISummary allMachines={ALL_MACHINES} />

        {/* Main Content */}
        {tab === "WORKFORCE" ? (
          <WorkforceTable />
        ) : (
          <>
            <SectionHeader title={`${tab} Machines`} machines={MACHINE_GROUPS[tab]} />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 12 }}>
              {MACHINE_GROUPS[tab].map(m => <MachineCard key={m.id} m={m} />)}
            </div>
          </>
        )}

        {/* Google Sheets Notice */}
        <div style={{ background: "#EEF1F8", border: `1px solid #1B2A4A30`, borderRadius: 12, padding: "16px 20px", marginTop: 24, display: "flex", gap: 12, alignItems: "flex-start" }}>
          <span style={{ fontSize: 20 }}>🔗</span>
          <div>
            <p style={{ color: C.navy, fontWeight: 700, fontSize: 13, margin: 0 }}>Google Sheets Integration Ready</p>
            <p style={{ color: C.textMid, fontSize: 12, marginTop: 4, margin: 0 }}>
              Replace mock data in <code style={{ background: C.border, padding: "1px 6px", borderRadius: 4 }}>constants/data.js</code> with
              the <code style={{ background: C.border, padding: "1px 6px", borderRadius: 4 }}>useDashboardData()</code> hook from the integration guide.
            </p>
          </div>
        </div>

        <p style={{ color: C.textGray, fontSize: 11, textAlign: "center", marginTop: 20 }}>
          Glades International · Manufacturing Operations · Plant 1
        </p>
      </div>
    </div>
  );
}