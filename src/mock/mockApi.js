// mockApi.js
// Contains all mock data generators & helper functions for the ETL dashboard

// Generate mock workflows
export function mockGenerateWorkflows() {
  return [
    {
      id: "WF-001",
      name: "Premium File Processing",
      status: "Failed",
      lastRun: "2025-11-24 09:12",
      errors: 12,
      processed: 842,
    },
    {
      id: "WF-002",
      name: "Payor Match",
      status: "Running",
      lastRun: "2025-11-24 10:02",
      errors: 0,
      processed: 120,
    },
    {
      id: "WF-003",
      name: "Balance Reconciliation",
      status: "Completed",
      lastRun: "2025-11-23 21:21",
      errors: 0,
      processed: 5400,
    },
    
  ];
}

// Generate last 10 days of random processed counts for chart
export function mockGenerateTrend() {
  const days = 10;
  const base = new Date();
  const arr = [];

  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(base);
    d.setDate(base.getDate() - i);
    arr.push({
      date: d.toISOString().slice(0, 10),
      processed: Math.floor(700 + Math.random() * 800),
    });
  }
  console.log(arr);
  return arr;
}

// Fetch mock logs for a workflow
export async function mockFetchLogs(id) {
  // await sleep(300);
  return [
    { ts: "2025-11-24 09:12:01", level: "ERROR", msg: "File parsing failed at record 234" },
    { ts: "2025-11-24 09:12:02", level: "WARN", msg: "Missing payor id on record 237" },
    { ts: "2025-11-24 09:12:05", level: "INFO", msg: "Retry scheduled" },
  ];
}

// Sleep helper
export function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}