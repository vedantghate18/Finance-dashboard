import { ArrowUpRight, ArrowDownRight, Wallet, DollarSign, CreditCard, Activity } from "lucide-react";
import { motion } from "framer-motion";

const cardConfig = {
  "Total Balance": { icon: Wallet, color: "cyan", glow: "rgba(34,211,238,0.12)" },
  "Monthly Income": { icon: DollarSign, color: "emerald", glow: "rgba(52,211,153,0.12)" },
  "Monthly Expenses": { icon: CreditCard, color: "rose", glow: "rgba(251,113,133,0.12)" },
  "Active Subscriptions": { icon: Activity, color: "purple", glow: "rgba(192,132,252,0.12)" },
};

const colorMap = {
  cyan: { text: "text-cyan-400", bg: "bg-cyan-400/10", border: "border-cyan-400/20", ring: "group-hover:border-cyan-400/40" },
  emerald: { text: "text-emerald-400", bg: "bg-emerald-400/10", border: "border-emerald-400/20", ring: "group-hover:border-emerald-400/40" },
  rose: { text: "text-rose-400", bg: "bg-rose-400/10", border: "border-rose-400/20", ring: "group-hover:border-rose-400/40" },
  purple: { text: "text-purple-400", bg: "bg-purple-400/10", border: "border-purple-400/20", ring: "group-hover:border-purple-400/40" },
};

const StatCards = ({ data }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
      {data.map((stat, index) => {
        const cfg = cardConfig[stat.title] || cardConfig["Total Balance"];
        const Icon = cfg.icon;
        const c = colorMap[cfg.color];

        return (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className={`relative group bg-[#0b1730]/80 backdrop-blur-sm border border-white/5 ${c.ring} rounded-3xl overflow-hidden cursor-default transition-colors duration-300`}
            style={{ padding: '24px' }}
          >
            {/* Ambient glow blob */}
            <div
              className="absolute -right-8 -top-8 w-40 h-40 rounded-full blur-3xl pointer-events-none transition-opacity duration-500 group-hover:opacity-100 opacity-60"
              style={{ background: cfg.glow }}
            />

            <div className="relative z-10 flex items-start justify-between gap-3 mb-6">
              <p className="text-sm font-medium text-slate-400 flex-1">{stat.title}</p>
              <div className={`p-2.5 rounded-2xl ${c.bg} border ${c.border} flex-shrink-0`}>
                <Icon size={20} className={c.text} strokeWidth={2} />
              </div>
            </div>

            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-white mb-4 tracking-tight leading-none">{stat.value}</h3>
              <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${stat.isPositive ? "bg-emerald-400/10 text-emerald-400" : "bg-rose-400/10 text-rose-400"}`}>
                {stat.isPositive
                  ? <ArrowUpRight size={13} strokeWidth={2.5} />
                  : <ArrowDownRight size={13} strokeWidth={2.5} />}
                {stat.trend}
                <span className="font-normal text-slate-500 ml-1">vs last month</span>
              </span>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export default StatCards;
