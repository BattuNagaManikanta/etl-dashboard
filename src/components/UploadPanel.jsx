import React from "react";

export default function UploadPanel({ onUpload, loading, filePreview }) {
  function handleFile(e) {
    const f = e.target.files && e.target.files[0];
    if (f) onUpload(f);
  }

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-slate-700">Upload file (premium / payor / xml)</label>

      <div className="flex gap-2">
        <label className="px-3 py-1 bg-blue-600 text-white rounded cursor-pointer">
          Choose File
          <input type="file" className="hidden" onChange={handleFile} />
        </label>

        <button
          className="px-3 py-1 rounded bg-emerald-600 text-white text-sm"
          disabled={loading}
        >
          Upload
        </button>
      </div>


      {/* Preview section */}
      {filePreview && (
        <div className="mt-2 p-2 bg-slate-50 border rounded text-xs">
          <div className="font-medium">
            {filePreview.name} • {(filePreview.size / 1024).toFixed(1)} KB
          </div>
        </div>
      )}

      <div className="text-xs text-slate-500">
        Tip: Upload a sample XML / CSV to simulate parsing & error highlighting.
      </div>
    </div>
  );
}