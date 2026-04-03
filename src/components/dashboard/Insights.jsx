import { TrendingUp, AlertCircle, Award, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const insights = [
  {
    icon: TrendingUp,
    color: "emerald",
    title: "Savings Up 12%",
    desc: "Your savings are up 12% compared to last month. Great job sticking to your budget!",
  },
  {
    icon: AlertCircle,
    color: "rose",
    title: "Highest Spending",
    desc: "Housing continues to be your largest expense, making up 46% of your outbound flow.",
  },
  {
    icon: Award,
    color: "purple",
    title: "Weekly Goal Met",
    desc: "You stayed under your $200 entertainment budget this week. Reward unlocked!",
  },
];

const colorMap = {
  emerald: { text: "text-emerald-400", bg: "bg-emerald-400/10", border: "border-emerald-400/20" },
  rose:    { text: "text-rose-400",    bg: "bg-rose-400/10",    border: "border-rose-400/20" },
  purple:  { text: "text-purple-400",  bg: "bg-purple-400/10",  border: "border-purple-400/20" },
};

const Insights = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-gradient-to-r from-cyan-500/5 via-blue-500/5 to-purple-500/5 border border-white/[0.07] rounded-3xl"
      style={{ padding: '24px' }}
    >
      <div className="flex items-center gap-2.5 mb-5">
        <div className="p-2 bg-cyan-400/10 rounded-xl border border-cyan-400/20">
          <Sparkles size={16} className="text-cyan-400" />
        </div>
        <h2 className="text-base font-bold text-white tracking-wide">AI Insights</h2>
        <span className="ml-auto text-xs font-semibold text-cyan-400 bg-cyan-400/10 border border-cyan-400/20 px-2.5 py-1 rounded-full">Live</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {insights.map((item, i) => {
          const c = colorMap[item.color];
          const Icon = item.icon;
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.08 }}
              className="flex items-start gap-4 bg-white/[0.03] hover:bg-white/[0.06] border border-white/5 hover:border-white/10 transition-all duration-300 p-4 rounded-2xl cursor-default"
            >
              <div className={`p-2.5 rounded-xl shrink-0 mt-0.5 ${c.bg} border ${c.border}`}>
                <Icon size={16} className={c.text} strokeWidth={2} />
              </div>
              <div>
                <p className="text-sm font-semibold text-white mb-1.5">{item.title}</p>
                <p className="text-xs text-slate-400 leading-relaxed pr-1">{item.desc}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default Insights;
