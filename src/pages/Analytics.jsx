import { motion } from "framer-motion";
import { TrendingUp, PieChart, Sparkles, ChevronDown } from "lucide-react";
import { useState } from "react";

const barData = [
  { month: "Jan", value: 42, color: "from-blue-600 to-cyan-400" },
  { month: "Feb", value: 68, color: "from-blue-600 to-cyan-400" },
  { month: "Mar", value: 35, color: "from-blue-600 to-cyan-400" },
  { month: "Apr", value: 85, color: "from-indigo-600 to-purple-400" },
  { month: "May", value: 58, color: "from-blue-600 to-cyan-400" },
  { month: "Jun", value: 92, color: "from-indigo-600 to-purple-400" },
  { month: "Jul", value: 74, color: "from-blue-600 to-cyan-400" },
  { month: "Aug", value: 48, color: "from-blue-600 to-cyan-400" },
  { month: "Sep", value: 63, color: "from-indigo-600 to-purple-400" },
  { month: "Oct", value: 88, color: "from-blue-600 to-cyan-400" },
  { month: "Nov", value: 51, color: "from-blue-600 to-cyan-400" },
  { month: "Dec", value: 76, color: "from-indigo-600 to-purple-400" },
];

const distributionData = [
  { label: "Housing",      pct: 46, color: "#22d3ee" },
  { label: "Food & Dining",pct: 19, color: "#818cf8" },
  { label: "Transport",    pct: 12, color: "#f472b6" },
  { label: "Entertainment",pct: 10, color: "#fbbf24" },
  { label: "Utilities",    pct: 13, color: "#a78bfa" },
];

const recommendations = [
  { title: "Reduce Dining Out",     desc: "You spent 15% more on dining this month. Try cooking 2 more meals per week.", badge: "Save $120", color: "emerald" },
  { title: "Subscription Audit",    desc: "3 inactive subscriptions detected. Canceling could improve monthly cashflow.",  badge: "Save $45",  color: "cyan" },
  { title: "Increase Savings Rate", desc: "Your income rose 5.4% this month. Consider bumping auto-savings by 2%.",         badge: "Grow Wealth",color: "purple" },
];

const badgeColors = {
  emerald: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  cyan:    "text-cyan-400    bg-cyan-500/10    border-cyan-500/20",
  purple:  "text-purple-400  bg-purple-500/10  border-purple-500/20",
};

const periods = ["1W", "1M", "3M", "1Y"];

export default function Analytics() {
  const [activePeriod, setActivePeriod] = useState("1M");

  return (
    <div className="max-w-[1600px] mx-auto w-full flex flex-col gap-8" style={{ padding: '32px 32px 80px 32px' }}>

      {/* ── Cashflow Chart ──────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-[#0b1730]/80 backdrop-blur-sm border border-white/5 rounded-3xl"
        style={{ padding: '28px' }}
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-cyan-500/10 text-cyan-400 rounded-xl border border-cyan-500/20">
              <TrendingUp size={18} strokeWidth={2} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Cashflow Projection</h2>
              <p className="text-sm text-slate-400 mt-0.5">Monthly income vs expenditure</p>
            </div>
          </div>

          <div className="flex bg-white/5 border border-white/10 rounded-xl gap-1 self-start sm:self-auto" style={{ padding: '4px' }}>
            {periods.map((p) => (
              <button
                key={p}
                onClick={() => setActivePeriod(p)}
                className={`rounded-lg text-xs font-bold transition-all duration-200 ${
                  activePeriod === p
                    ? "bg-cyan-500 text-black shadow-lg shadow-cyan-500/25"
                    : "text-slate-400 hover:text-white"
                }`}
                style={{ padding: '6px 16px' }}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Bar chart */}
        <div className="flex items-end justify-between gap-2 h-56 px-2 relative">
          {/* Grid lines */}
          {[0, 25, 50, 75, 100].map((val) => (
            <div
              key={val}
              className="absolute inset-x-2 border-t border-white/[0.04] pointer-events-none"
              style={{ bottom: `${val}%` }}
            />
          ))}

          {barData.map((bar, i) => (
            <div key={bar.month} className="relative flex flex-col items-center justify-end flex-1 h-full group z-10">
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none bg-[#0b1730] border border-white/10 rounded-lg text-xs font-bold text-white whitespace-nowrap shadow-xl" style={{ padding: '6px 10px' }}>
                ${(bar.value * 125).toLocaleString()}
              </div>

              {/* Bar */}
              <motion.div
                initial={{ scaleY: 0, originY: 1 }}
                animate={{ scaleY: 1 }}
                transition={{ duration: 0.7, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
                style={{ height: `${bar.value}%` }}
                className={`w-full max-w-[28px] rounded-t-lg bg-gradient-to-t ${bar.color} opacity-70 group-hover:opacity-100 transition-opacity cursor-pointer`}
              />

               <span 
                className="text-[10px] text-slate-600 font-medium uppercase tracking-wider"
                style={{ marginTop: '8px' }}
              >
                {bar.month}
              </span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* ── Bottom Row ──────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* Expense Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-[#0b1730]/80 backdrop-blur-sm border border-white/5 rounded-3xl flex flex-col gap-6"
          style={{ padding: '28px' }}
        >
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-purple-500/10 text-purple-400 rounded-xl border border-purple-500/20">
              <PieChart size={18} strokeWidth={2} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Expense Distribution</h2>
              <p className="text-sm text-slate-400 mt-0.5">Breakdown by category</p>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            {distributionData.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + i * 0.07 }}
                className="flex flex-col gap-2"
              >
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                    <span className="text-slate-300 font-medium">{item.label}</span>
                  </div>
                  <span className="font-bold text-white">{item.pct}%</span>
                </div>
                <div className="h-1.5 w-full bg-white/[0.05] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${item.pct}%` }}
                    transition={{ duration: 0.8, delay: 0.2 + i * 0.08, ease: "easeOut" }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* AI Recommendations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="bg-[#0b1730]/80 backdrop-blur-sm border border-white/5 rounded-3xl flex flex-col gap-6"
          style={{ padding: '28px' }}
        >
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-emerald-500/10 text-emerald-400 rounded-xl border border-emerald-500/20">
              <Sparkles size={18} strokeWidth={2} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">AI Recommendations</h2>
              <p className="text-sm text-slate-400 mt-0.5">Personalized financial tips</p>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            {recommendations.map((rec, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25 + i * 0.1 }}
                className="flex items-center gap-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] hover:border-white/10 transition-all duration-200 cursor-pointer group"
                style={{ padding: '16px' }}
              >
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-bold text-white group-hover:text-cyan-100 transition-colors">{rec.title}</h4>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed line-clamp-2">{rec.desc}</p>
                </div>
                <span className={`shrink-0 text-xs font-bold px-3 py-1.5 rounded-full border whitespace-nowrap ${badgeColors[rec.color]}`}>
                  {rec.badge}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </div>
  );
}
