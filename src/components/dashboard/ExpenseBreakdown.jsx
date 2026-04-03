import { motion } from "framer-motion";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#0b1730] border border-white/10 px-4 py-3 rounded-xl shadow-2xl">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: payload[0].payload.fill }} />
          <p className="text-sm font-semibold text-white">{payload[0].name}</p>
          <span className="text-slate-300 ml-1">${payload[0].value}</span>
        </div>
      </div>
    );
  }
  return null;
};

const ExpenseBreakdown = ({ data }) => {
  const total = data.reduce((sum, d) => sum + d.value, 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-[#0b1730]/80 backdrop-blur-sm border border-white/5 rounded-3xl h-full flex flex-col min-h-[380px]"
      style={{ padding: '24px' }}
    >
      <div className="mb-6">
        <h2 className="text-lg font-bold text-white">Expense Breakdown</h2>
        <p className="text-sm text-slate-400 mt-1">Distribution by category</p>
      </div>

      {/* Donut chart */}
      <div className="w-full h-[180px] relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={56}
              outerRadius={78}
              paddingAngle={4}
              dataKey="value"
              stroke="none"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        {/* Center label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">Total</span>
          <span className="text-2xl font-bold text-white mt-0.5">${total.toLocaleString()}</span>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-7 flex flex-col gap-3">
        {data.map((item) => {
          const pct = ((item.value / total) * 100).toFixed(0);
          return (
            <div key={item.name} className="flex items-center gap-3">
              <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.fill }} />
              <span className="text-sm text-slate-300 flex-1">{item.name}</span>
              <div className="flex items-center gap-3">
                <div className="h-1 w-[60px] lg:w-16 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${pct}%`, backgroundColor: item.fill }} />
                </div>
                <span className="text-sm font-semibold text-white w-16 lg:w-20 text-right">${item.value}</span>
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default ExpenseBreakdown;
