import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const SidebarNavItem = ({ title, path, icon: Icon, active, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.08 + index * 0.05, duration: 0.4, ease: "easeOut" }}
    >
      <Link
        to={path}
        className={`relative group flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 ${
          active
            ? "text-white bg-white/[0.06] border border-white/[0.08]"
            : "text-slate-400 hover:text-white hover:bg-white/[0.04] border border-transparent"
        }`}
      >
        {/* Active left bar */}
        {active && (
          <motion.span
            layoutId="nav-indicator"
            className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-cyan-400 rounded-r-full shadow-[0_0_8px_rgba(34,211,238,0.7)]"
            transition={{ type: "spring", stiffness: 350, damping: 30 }}
          />
        )}

        {/* Icon box */}
        <div
          className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-200 ${
            active
              ? "bg-cyan-400/15 text-cyan-300"
              : "bg-white/[0.04] text-slate-400 group-hover:bg-white/[0.07] group-hover:text-slate-200"
          }`}
        >
          <Icon size={16} strokeWidth={active ? 2.5 : 2} />
        </div>

        <span className={`text-sm font-medium tracking-wide flex-1 min-w-0 truncate pr-2 ${active ? "text-white" : ""}`}>
          {title}
        </span>

        {/* Active dot on right */}
        {active && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="ml-auto w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_6px_rgba(34,211,238,0.8)]"
          />
        )}
      </Link>
    </motion.div>
  );
};

export default SidebarNavItem;
