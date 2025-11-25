import React from "react";

export default function LogsModal({ workflow, logs, onClose, onRetry, loading }) {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-40">
      <div className="bg-white rounded-lg w-11/12 md:w-3/4 lg:w-1/2 p-4 shadow-lg">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-semibold">Logs — {workflow.name}</h3>
            <div className="text-xs text-slate-500">
              {workflow.id} • Last run: {workflow.lastRun}
            </div>
          </div>

          <div className="flex gap-2">
            <button
              className="px-3 py-1 rounded bg-emerald-600 text-white text-sm hover:bg-emerald-700"
              onClick={onRetry}
              disabled={loading}
            >
              Retry
            </button>

            <button
              className="px-3 py-1 rounded bg-slate-100 text-sm hover:bg-slate-200"
              onClick={onClose}
            >
              Close
            </button>
          </div>
        </div>

        {/* Logs */}
        <div className="mt-4 bg-slate-50 p-3 rounded h-56 overflow-y-auto font-mono text-xs">
          {logs.length === 0 ? (
            <div className="text-slate-400">No logs available.</div>
          ) : (
            logs.map((l, i) => (
              <div key={i} className="mb-2">
                <span className="text-slate-500 mr-2">[{l.ts}]</span>
                <span className="font-semibold mr-2">{l.level}</span>
                <span>{l.msg}</span>
              </div>
            )))}
        </div>
      </div>
    </div>
  );

}