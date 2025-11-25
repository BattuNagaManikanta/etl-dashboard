# 🧰 ETL Monitoring Dashboard

A lightweight React-based dashboard for monitoring ETL workflows.  
Includes workflow status tracking, log viewing, retry operations, trend visualization, and file upload processing with optimistic UI updates.

---

## 🚀 Features

### ✅ Workflow Monitoring
- View workflow list with status (`Completed`, `Failed`, `Running`)
- Retry failed workflows with optimistic UI update
- Auto-updates trend data when retries occur

### 📜 Logs Viewer
- Click any workflow to fetch & view logs
- Clean modal UI
- Retry directly from the logs modal

### 📈 Trend Chart
- Shows daily processed counts
- Updates automatically when workflows are retried

### 📤 File Upload Panel
- Upload XML or other files
- Displays file preview (name, size, snippet)
- Updates processing count dynamically

### ⚙️ System Health Panel
- Shows mock values for:
  - API latency
  - DB connections
  - Pending jobs

---

## 🏗️ Tech Stack

- **React 18**
- **TailwindCSS**
- Custom components for workflows, logs, trends, and uploads
- Mock API utilities:
  - `mockGenerateWorkflows`
  - `mockFetchLogs`
  - `mockGenerateTrend`
  - `sleep`

---

## 📁 Project Structure

src/
├── components/
│ ├── WorkflowTable.jsx
│ ├── LogsModal.jsx
│ ├── UploadPanel.jsx
│ └── TrendChart.jsx
├── mock/
│ └── mockApi.js
└── App.jsx



---

## 🧠 Key Concepts

### **useState**
Manages:
- workflows
- selected workflow
- logs
- trend data
- loading state
- file preview
- modal visibility

### **useEffect**
Loads initial workflows and trend data on mount.

### **useMemo**
Computes:
- total processed counts
- failed workflow count
- running workflow count

### **Optimistic UI**
Retry operation updates UI instantly before mock API returns.

---

## ▶️ Getting Started

### 1. Install dependencies

```bash
npm install
```
### 2. Run development server

```bash
npm run dev
```

### 3. Build for production

```bash
npm run build
```


