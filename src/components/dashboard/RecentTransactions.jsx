import { motion } from "framer-motion";
import { ShoppingBag, ArrowDownLeft, ArrowUpRight, Tv, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const iconMap = {
  shopping:     { Icon: ShoppingBag,   bg: "bg-pink-400/10",    text: "text-pink-400" },
  income:       { Icon: ArrowDownLeft, bg: "bg-emerald-400/10", text: "text-emerald-400" },
  subscription: { Icon: Tv,            bg: "bg-purple-400/10",  text: "text-purple-400" },
};

const RecentTransactions = ({ data }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.15 }}
      className="bg-[#0b1730]/80 backdrop-blur-sm border border-white/5 rounded-3xl overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/5" style={{ padding: '28px 24px 20px 24px' }}>
        <div>
          <h2 className="text-lg font-bold text-white">Recent Transactions</h2>
          <p className="text-sm text-slate-400 mt-0.5">Your latest financial activity</p>
        </div>
        <Link
          to="/transactions"
          className="flex items-center gap-1.5 text-sm font-semibold text-cyan-400 hover:text-cyan-300 transition-colors group"
        >
          View All
          <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      {/* Rows */}
      <div className="divide-y divide-white/[0.04]">
        {data.map((tx, index) => {
          const cfg = iconMap[tx.icon] || (tx.amount > 0
            ? { Icon: ArrowDownLeft, bg: "bg-emerald-400/10", text: "text-emerald-400" }
            : { Icon: ArrowUpRight,  bg: "bg-rose-400/10",    text: "text-rose-400" });
          const { Icon } = cfg;

          return (
            <motion.div
              key={tx.id}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.25 + index * 0.06 }}
              className="flex items-center justify-between hover:bg-white/[0.025] transition-colors group cursor-pointer"
              style={{ padding: '20px 24px' }}
            >
              <div className="flex items-center gap-4">
                <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${cfg.bg} ${cfg.text}`}>
                  <Icon size={20} strokeWidth={2} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white group-hover:text-cyan-100 transition-colors">{tx.name}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{tx.category} · {tx.date}</p>
                </div>
              </div>

              <div className="text-right flex flex-col items-end gap-1.5">
                <p className={`text-sm font-bold ${tx.amount > 0 ? "text-emerald-400" : "text-white"}`}>
                  {tx.amount > 0 ? "+" : ""}${Math.abs(tx.amount).toFixed(2)}
                </p>
                <div className="flex items-center gap-1 bg-white/[0.04] border border-white/[0.08] px-2 py-0.5 rounded-md">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Completed</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default RecentTransactions;
