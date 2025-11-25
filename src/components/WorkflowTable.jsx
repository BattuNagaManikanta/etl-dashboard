import React from "react";
import StatusBadge from "./StatusBadge";

export default function WorkflowTable({ workflows, openLogs, retryWorkflow, isLoading }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-semibold">Workflows</h2>
        <span className="text-xs text-slate-500">Updated: {new Date().toLocaleString()}</span>
      </div>

      <table className="w-full text-sm table-auto">
        <thead>
          <tr className="text-left text-slate-500">
            <th className="py-2">Workflow</th>
            <th className="py-2">Status</th>
            <th className="py-2">Last Run</th>
            <th className="py-2">Processed</th>
            <th className="py-2">Errors</th>
            <th className="py-2">Actions</th>
          </tr>
        </thead>

        <tbody>
          {workflows.map((w) => (
            <tr key={w.id} className="border-t">
              <td className="py-3">
                <div className="font-medium">{w.name}</div>
                <div className="text-xs text-slate-400">{w.id}</div>
              </td>

              <td className="py-3">
                <StatusBadge status={w.status} />
              </td>

              <td className="py-3 text-slate-500">{w.lastRun}</td>

              <td className="py-3">{w.processed}</td>

              <td className="py-3">{w.errors}</td>

              <td className="py-3">
                <div className="flex gap-2">
                  <button
                    className="px-3 py-1 rounded bg-slate-100 text-sm hover:bg-slate-200"
                    onClick={() => openLogs(w)}
                    disabled={isLoading}
                  >
                    Logs
                  </button>

                  <button
                    className="px-3 py-1 rounded bg-emerald-600 text-white text-sm hover:bg-emerald-700"
                    onClick={() => retryWorkflow(w)}
                    disabled={isLoading}
                  >
                    Retry
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
