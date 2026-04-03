import { motion } from "framer-motion";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#0b1730] border border-white/10 px-4 py-3 rounded-2xl shadow-2xl backdrop-blur-xl">
        <p className="text-xs text-slate-400 font-medium mb-2 uppercase tracking-wider">{label}</p>
        {payload.map((entry, index) => (
          <div key={index} className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
            <p className="text-sm font-semibold text-white">
              {entry.name}: <span className="text-slate-300 font-normal">${entry.value.toLocaleString()}</span>
            </p>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

const BalanceChart = ({ data }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="bg-[#0b1730]/80 backdrop-blur-sm border border-white/5 rounded-3xl h-full flex flex-col min-h-[380px]"
      style={{ padding: '28px' }}
    >
      <div className="flex items-start justify-between mb-7">
        <div>
          <h2 className="text-lg font-bold text-white">Balance Overview</h2>
          <p className="text-sm text-slate-400 mt-1">Net worth progression over time</p>
        </div>
        <select className="bg-white/5 border border-white/10 hover:border-white/20 text-white text-sm rounded-xl px-4 py-2 outline-none focus:border-cyan-400/50 transition-colors cursor-pointer">
          <option>Last 6 Months</option>
          <option>Last Year</option>
        </select>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-5 mb-5">
        <div className="flex items-center gap-2">
          <div className="w-3 h-0.5 bg-cyan-400 rounded" />
          <span className="text-xs font-medium text-slate-400">Balance</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-0.5 bg-emerald-400 rounded" />
          <span className="text-xs font-medium text-slate-400">Income</span>
        </div>
      </div>

      <div className="flex-1 w-full min-h-[260px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 6, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#34d399" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#34d399" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
            <XAxis dataKey="name" stroke="transparent" tick={{ fill: "#64748b", fontSize: 12, fontWeight: 500 }} tickLine={false} axisLine={false} dy={8} />
            <YAxis stroke="transparent" tick={{ fill: "#64748b", fontSize: 12 }} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: "rgba(255,255,255,0.05)", strokeWidth: 1 }} />
            <Area type="monotone" dataKey="income" name="Income" stroke="#34d399" strokeWidth={2} fillOpacity={1} fill="url(#colorIncome)" />
            <Area type="monotone" dataKey="balance" name="Balance" stroke="#22d3ee" strokeWidth={2.5} fillOpacity={1} fill="url(#colorBalance)" activeDot={{ r: 5, fill: "#22d3ee", stroke: "#0b1730", strokeWidth: 3 }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

export default BalanceChart;
