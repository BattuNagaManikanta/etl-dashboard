import React from "react";

export default function StatusBadge({ status }) {
  const styles = {
    Running: "bg-yellow-100 text-yellow-700",
    Failed: "bg-red-100 text-red-700",
    Completed: "bg-green-100 text-green-700",
    Pending: "bg-slate-100 text-slate-700",
  };

  return (
    <span
      className={`inline-block px-2 py-1 rounded text-xs ${
        styles[status] || styles.Pending
      }`}
    >
      {status}
    </span>
  );
}