import { LifeBuoy, LogOut, Zap, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

const SidebarFooter = () => {
  return (
    <div className="flex flex-col gap-4 w-full pt-4 border-t border-white/5">

      {/* Upgrade card */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 p-5 cursor-pointer group"
      >
        {/* Hover shimmer */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.04] to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out pointer-events-none" />
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-indigo-500/20 text-indigo-300">
              <Zap size={13} />
            </div>
            <div>
              <p className="text-sm font-bold text-white">Upgrade to Pro</p>
              <p className="text-[11px] text-slate-400 mt-0.5">Unlock AI forecasting</p>
            </div>
          </div>
          <ChevronRight size={15} className="text-indigo-400 group-hover:translate-x-1 transition-transform" />
        </div>
      </motion.div>

      {/* Helper links */}
      <div className="flex flex-col gap-0.5">
        <button className="group flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/[0.04] transition-all duration-200">
          <LifeBuoy size={17} strokeWidth={1.8} className="shrink-0" />
          <span className="text-sm font-medium">Help & Support</span>
        </button>
        <button className="group flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-rose-500/[0.07] transition-all duration-200">
          <LogOut size={17} strokeWidth={1.8} className="shrink-0" />
          <span className="text-sm font-medium">Sign Out</span>
        </button>
      </div>

      {/* User row */}
      <div className="flex items-center gap-3 p-3 rounded-2xl hover:bg-white/[0.04] transition-colors cursor-pointer group border border-transparent hover:border-white/5">
        <div className="relative shrink-0">
          <div className="w-9 h-9 rounded-full ring-2 ring-cyan-400/30 overflow-hidden">
            <img
              src="https://i.pravatar.cc/150?img=68"
              alt="Alex Morgan"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-[#060c18] flex items-center justify-center">
            <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
          </div>
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-white truncate leading-tight">Alex Morgan</p>
          <p className="text-[11px] text-slate-500 mt-0.5 truncate">Free Plan</p>
        </div>
      </div>

    </div>
  );
};

export default SidebarFooter;
