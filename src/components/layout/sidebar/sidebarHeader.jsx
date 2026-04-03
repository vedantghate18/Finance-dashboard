import { motion } from "framer-motion";

const SidebarHeader = () => {
  return (
    <div className="flex items-center gap-4 px-3 mb-2">
      <div className="relative flex items-center justify-center shrink-0">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 rounded-xl bg-gradient-to-tr from-cyan-400 via-indigo-500 to-purple-500 opacity-40 blur-[6px]"
        />
        <div className="relative w-12 h-12 rounded-xl bg-[#081020] border border-white/10 flex items-center justify-center z-10 shadow-xl overflow-hidden group">
           <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
           <div className="w-5 h-5 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 shadow-[0_0_15px_rgba(34,211,238,0.6)] relative z-10" />
           
           {/* Inner ring */}
           <motion.div 
             animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
             transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
             className="absolute w-8 h-8 rounded-full border border-cyan-400/30"
           />
        </div>
      </div>
      <div className="flex flex-col min-w-0">
        <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 via-blue-200 to-white tracking-wide truncate">
          Obsidian
        </h1>
        <p className="text-[10px] text-cyan-500/80 font-semibold tracking-[0.2em] uppercase mt-0.5 truncate">
          Finance Hub
        </p>
      </div>
    </div>
  );
};

export default SidebarHeader;
