import StatCards from "../components/dashboard/StatCards";
import Insights from "../components/dashboard/Insights";
import BalanceChart from "../components/dashboard/BalanceChart";
import ExpenseBreakdown from "../components/dashboard/ExpenseBreakdown";
import RecentTransactions from "../components/dashboard/RecentTransactions";
import { statData, balanceData, expenseData, recentTransactions } from "../data/mockData";
import { motion } from "framer-motion";
import { TrendingUp, CalendarDays } from "lucide-react";

const Dashboard = () => {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long", year: "numeric", month: "long", day: "numeric"
  });

  return (
    <div className="px-4 sm:px-6 lg:px-8 pt-10 pb-20 max-w-[1600px] mx-auto w-full flex flex-col gap-8">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <p className="padding-y-2 text-sm text-slate-500 font-medium uppercase tracking-widest mb-1">Overview</p>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">Good morning, Alex 👋</h1>
          <p className="text-slate-400 mt-1.5">Here's what's happening with your finances today.</p>
        </div>
        <div 
          className="flex items-center gap-3 bg-white/[0.04] border border-white/10 hover:border-white/20 transition-colors rounded-2xl shrink-0 text-sm text-slate-300 font-medium cursor-default"
          style={{ padding: '12px 20px' }}
        >
          <CalendarDays size={16} className="text-cyan-400" />
          <span>{today}</span>
        </div>
      </motion.div>

      {/* Stat Cards */}
      <StatCards data={statData} />

      {/* AI Insights */}
      <Insights />

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <BalanceChart data={balanceData} />
        </div>
        <div className="lg:col-span-1 ">
          <ExpenseBreakdown data={expenseData} />
        </div>
      </div>
      {/* Recent Transactions */}
      <RecentTransactions data={recentTransactions} />
    </div>
  );
};

export default Dashboard;
