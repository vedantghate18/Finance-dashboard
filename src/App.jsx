import { Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./components/layout/sidebar/Sidebar";
import Topbar from "./components/layout/topbar/Topbar";
import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import Wallet from "./pages/Wallet";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";

function App() {
  return (
    <div className="flex font-sans h-screen bg-[#050b1a] text-white overflow-hidden selection:bg-cyan-500/30 p-2 gap-2">
      <Sidebar />
      <div className="flex-1 flex flex-col h-full min-w-0 overflow-hidden rounded-2xl bg-[#070d1c] border border-white/[0.04]">
        <Topbar />
        <main className="flex-1 overflow-y-auto overflow-x-hidden w-full px-2 pt-4 pb-8">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/transactions" element={<Transactions />} />
            <Route path="/wallet" element={<Wallet />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/settings" element={<Settings />} />
            {/* Catch-all to redirect back */}
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;
