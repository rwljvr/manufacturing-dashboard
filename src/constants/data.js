export const ICM_MACHINES = [
  { id: "ICM 1", item: "—",                  status: "Idle / Waiting",     downtime: 0, operator: "No Schedule",           actual: 0, plan: 0,     condition: "NO PLAN" },
  { id: "ICM 3", item: "—",                  status: "Breakdown",          downtime: 0, operator: "Stabilization",          actual: 0, plan: 0,     condition: "NO PLAN" },
  { id: "ICM 4", item: "4.5oz Cup PSW",       status: "Running/Operating",  downtime: 0, operator: "Running",               actual: 0, plan: 0,     condition: "Critical Underperformance" },
  { id: "ICM 5", item: "—",                  status: "Breakdown",          downtime: 0, operator: "Malf servo motor",       actual: 0, plan: 0,     condition: "NO PLAN" },
  { id: "ICM 6", item: "New Zealand Lid PPB", status: "Breakdown",          downtime: 0, operator: "Load mold 3.8L lids",   actual: 0, plan: 14000, condition: "Critical Underperformance" },
  { id: "ICM 7", item: "Da Vinci Tray",       status: "Shutdown / Offline", downtime: 0, operator: "Running",               actual: 0, plan: 0,     condition: "NO PLAN" },
  { id: "ICM 8", item: "—",                  status: "Idle / Waiting",     downtime: 0, operator: "No Schedule",           actual: 0, plan: 0,     condition: "NO PLAN" },
];

export const KMD_MACHINES = [
  { id: "KMD 1", item: "90mm Sip Lid Rpet PH/MY", status: "Running/Operating",  downtime: 0, operator: "Running",     actual: 0, plan: 0,      condition: "NO PLAN" },
  { id: "KMD 2", item: "MCD 1oz LID PPC",          status: "Idle / Waiting",     downtime: 0, operator: "Running",     actual: 0, plan: 420000, condition: "Critical Underperformance" },
  { id: "KMD 3", item: "80mm Sip Lid Rpet MY",     status: "Running/Operating",  downtime: 0, operator: "Running",     actual: 0, plan: 200000, condition: "Critical Underperformance" },
  { id: "KMD 4", item: "90mm Sip Lid Rpet PH",     status: "Running/Operating",  downtime: 0, operator: "Running",     actual: 0, plan: 40000,  condition: "Critical Underperformance" },
  { id: "70K1",  item: "—",                         status: "Shutdown / Offline", downtime: 0, operator: "No planned",  actual: 0, plan: 0,      condition: "NO PLAN" },
  { id: "70K2",  item: "SFG 16oz Float PPC",        status: "Running/Operating",  downtime: 0, operator: "Running",     actual: 0, plan: 35000,  condition: "Critical Underperformance" },
  { id: "70K3",  item: "3oz CUP JFC",               status: "Idle / Waiting",     downtime: 0, operator: "No schedule", actual: 0, plan: 0,      condition: "NO PLAN" },
  { id: "70K5",  item: "Large Cup Rpet",             status: "Running/Operating",  downtime: 0, operator: "Running",     actual: 0, plan: 0,      condition: "NO PLAN" },
];

export const VANDAM_MACHINES = [
  { id: "VANDAM 1", item: "No schedule",      status: "Breakdown",          downtime: 0, operator: "Corona Treater replacement", actual: 0, plan: 0,     condition: "NO PLAN" },
  { id: "VANDAM 2", item: "20oz Sbux Core",   status: "Running/Operating",  downtime: 0, operator: "Running",                   actual: 0, plan: 16000, condition: "Critical Underperformance" },
  { id: "VANDAM 3", item: "No schedule",      status: "Breakdown",          downtime: 0, operator: "Worn out main drive",        actual: 0, plan: 0,     condition: "NO PLAN" },
  { id: "VANDAM 4", item: "Large RPET NB NZ", status: "Running/Operating",  downtime: 0, operator: "Running",                   actual: 0, plan: 0,     condition: "NO PLAN" },
  { id: "VANDAM 5", item: "6oz Mango Fiesta", status: "Idle / Waiting",     downtime: 0, operator: "No planned",                actual: 0, plan: 22000, condition: "Critical Underperformance" },
  { id: "VANDAM 6", item: "12oz Sbux Core",   status: "Running/Operating",  downtime: 0, operator: "Running",                   actual: 0, plan: 0,     condition: "NO PLAN" },
];

export const WORKFORCE = [
  { dept: "EXTRUSION",  llA:1, llP:1, procA:2, procP:2, inspA:0,  inspP:0,  mhA:0, mhP:0, totalA:3,  totalP:3,  rateA:100 },
  { dept: "THERMO",     llA:2, llP:2, procA:2, procP:2, inspA:13, inspP:13, mhA:2, mhP:2, totalA:19, totalP:19, rateA:100 },
  { dept: "PRINTING",   llA:1, llP:1, procA:2, procP:2, inspA:5,  inspP:5,  mhA:0, mhP:1, totalA:8,  totalP:9,  rateA:89  },
  { dept: "THERMO ICM", llA:1, llP:1, procA:2, procP:2, inspA:5,  inspP:5,  mhA:0, mhP:0, totalA:8,  totalP:8,  rateA:100 },
  { dept: "INJECTION",  llA:1, llP:1, procA:1, procP:1, inspA:17, inspP:17, mhA:1, mhP:1, totalA:20, totalP:20, rateA:100 },
  { dept: "LABELING",   llA:0, llP:1, procA:0, procP:0, inspA:4,  inspP:8,  mhA:0, mhP:0, totalA:4,  totalP:9,  rateA:44  },
  { dept: "RECYCLING",  llA:0, llP:0, procA:0, procP:0, inspA:2,  inspP:2,  mhA:0, mhP:0, totalA:2,  totalP:2,  rateA:100 },
];

export const MACHINE_GROUPS = {
  ICM:    ICM_MACHINES,
  KMD:    KMD_MACHINES,
  VANDAM: VANDAM_MACHINES,
};