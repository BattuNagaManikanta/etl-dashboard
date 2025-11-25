import React, { useEffect, useState, useMemo } from "react";
import WorkflowTable from "./components/WorkflowTable";
import LogsModal from "./components/LogsModal";
import UploadPanel from "./components/UploadPanel";
import TrendChart from "./components/TrendChart";
import { mockGenerateWorkflows, mockGenerateTrend, mockFetchLogs, sleep } from "./mock/mockApi";

export default function App() {
  const [workflows, setWorkflows] = useState([]);
  const [selectedWorkflow, setSelectedWorkflow] = useState(null);
  const [logs, setLogs] = useState([]);
  const [trendData, setTrendData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [filePreview, setFilePreview] = useState(null);

  console.log("App rendered");
  useEffect(() => {
    console.log("useEffect Running ..........");
    setWorkflows(mockGenerateWorkflows());
    setTrendData(mockGenerateTrend());
  }, []);

  async function openLogs(workflow) {
    setIsLoading(true);
    const data = await mockFetchLogs(workflow.id);
    setSelectedWorkflow(workflow);
    setLogs(data);
    setIsLoading(false);
  }

  async function retryWorkflow(workflow) {
    setIsLoading(true);

    // optimistic update
    setWorkflows((prev) =>
      prev.map((w) => (w.id === workflow.id ? { ...w, status: "Running" } : w))
    );

    await sleep(700);
    const success = Math.random() > 0.3;

    setWorkflows((prev) =>
      prev.map((w) =>
        w.id === workflow.id
          ? { ...w, status: success ? "Completed" : "Failed", errors: success ? 0 : w.errors }
          : w
      )
    );

    setTrendData((t) => {
      const next = t.slice(1);
      next.push({ date: new Date().toISOString().slice(0, 10), processed: 700 + Math.floor(Math.random() * 800) });
      return next;
    });

    setIsLoading(false);
  }

  async function uploadFile(file) {
    setIsLoading(true);
    const text = await file.text();
    setFilePreview({ name: file.name, size: file.size, snippet: text.slice(0, 1200) });
    await sleep(600);
    setWorkflows((prev) => prev.map((w, i) => (i === 0 ? { ...w, processed: w.processed + 120 } : w)));
    setIsLoading(false);
  }

  const summary = useMemo(() => {
    const total = workflows.reduce((s, w) => s + w.processed, 0);
    const failed = workflows.filter((w) => w.status === "Failed").length;
    const running = workflows.filter((w) => w.status === "Running").length;
    return { totalProcessed: total, failed, running };
  }, [workflows]);

  if(workflows.length === 0){
    return (
      <div className="h-screen flex justify-center items-center bg-black/80">Loading</div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-6xl mx-auto">
        <header className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold">ETL Monitoring Dashboard</h1>
            <p className="text-sm text-slate-500">Monitor workflows, logs, retries & trends.</p>
          </div>
          <div className="flex gap-4 items-center">
            <div className="text-sm text-slate-600">Total Processed</div>
            <div className="px-3 py-2 bg-white rounded shadow text-lg font-semibold">{summary.totalProcessed}</div>
            <div className="text-sm text-slate-500">Failed: {summary.failed}</div>
            <div className="text-sm text-slate-500">Running: {summary.running}</div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 ">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <WorkflowTable
                workflows={workflows}
                openLogs={openLogs}
                retryWorkflow={retryWorkflow}
                isLoading={isLoading}
              />
            </div>

            <div className="bg-white p-4 rounded-lg shadow-sm">
              <TrendChart data={trendData} />
            </div>
          </div>

          <div className="space-y-6 relative">
            <div className="space-y-6 lg:fixed">
              <div className="bg-white p-4 rounded-lg shadow-sm">
              <UploadPanel onUpload={uploadFile} loading={isLoading} filePreview={filePreview} />
            </div>

            <div className="bg-white p-4 rounded-lg shadow-sm">
              <h3 className="text-lg font-semibold mb-3">System Health</h3>
              <div className="flex flex-col gap-3 text-sm text-slate-700">
                <div className="flex justify-between bg-slate-50 p-2 rounded"><span>API Latency</span><span>120ms</span></div>
                <div className="flex justify-between bg-slate-50 p-2 rounded"><span>DB Connections</span><span>12 / 100</span></div>
                <div className="flex justify-between bg-slate-50 p-2 rounded"><span>Pending Jobs</span><span>3</span></div>
              </div>
            </div>
            </div>
          </div>
        </div>

        {selectedWorkflow && (
          <LogsModal
            workflow={selectedWorkflow}
            logs={logs}
            onClose={() => setSelectedWorkflow(null)}
            onRetry={() => retryWorkflow(selectedWorkflow)}
            loading={isLoading}
          />
        )}
      </div>
    </div>
  );
}
