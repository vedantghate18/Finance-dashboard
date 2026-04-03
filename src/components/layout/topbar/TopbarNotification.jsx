import { Bell } from "lucide-react";

const TopbarNotification = () => {
  return (
    <button className="relative p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-slate-400 hover:text-white transition-all duration-200 border border-white/[0.07]">
      <Bell size={17} strokeWidth={2} />
      <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_6px_rgba(34,211,238,0.8)]" />
    </button>
  );
};

export default TopbarNotification;
