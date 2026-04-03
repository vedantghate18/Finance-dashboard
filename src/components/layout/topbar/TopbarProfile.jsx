import { ChevronDown, ShieldAlert, ShieldCheck } from "lucide-react";
import { useState } from "react";
import useStore from "../../../store/useStore";
import { motion, AnimatePresence } from "framer-motion";

const TopbarProfile = () => {
  const { role, setRole } = useStore();
  const [isOpen, setIsOpen] = useState(false);

  const handleRoleChange = (newRole) => {
    setRole(newRole);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 cursor-pointer p-1.5 pr-3 rounded-full hover:bg-white/5 border border-transparent hover:border-white/10 transition-all duration-300"
      >
        <div className="w-8 h-8 rounded-full overflow-hidden border border-cyan-400/30">
          <img 
            src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80" 
            alt="User Profile" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="hidden sm:block">
          <p className="text-sm font-medium text-white leading-tight">Alex Morgan</p>
          <div className="flex items-center gap-1 text-xs text-slate-400">
            {role === 'Admin' ? <ShieldAlert size={10} className="text-cyan-400" /> : <ShieldCheck size={10} />}
            <span>{role}</span>
          </div>
        </div>
        <ChevronDown size={14} className={`text-slate-400 hidden sm:block transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="absolute right-0 top-full mt-2 w-56 bg-[#0b1730] border border-white/10 shadow-2xl rounded-2xl z-50 overflow-hidden backdrop-blur-xl"
            style={{ padding: '8px' }}
          >
            <div className="border-b border-white/5 mb-2" style={{ padding: '8px 12px' }}>
              <p className="text-[10px] text-slate-500 mb-2 uppercase tracking-widest font-bold">Simulate Role</p>
              <div className="flex bg-[#050b1a] rounded-xl" style={{ padding: '4px' }}>
                <button 
                  onClick={() => handleRoleChange('Admin')}
                  className={`flex-1 text-xs rounded-lg font-bold transition-all duration-200 ${role === 'Admin' ? 'bg-cyan-500 text-[#050b1a] shadow-lg shadow-cyan-500/20' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
                  style={{ padding: '8px 0' }}
                >
                  Admin
                </button>
                <button 
                  onClick={() => handleRoleChange('Viewer')}
                  className={`flex-1 text-xs rounded-lg font-bold transition-all duration-200 ${role === 'Viewer' ? 'bg-cyan-500 text-[#050b1a] shadow-lg shadow-cyan-500/20' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
                  style={{ padding: '8px 0' }}
                >
                  Viewer
                </button>
              </div>
            </div>
            <button className="w-full text-left text-sm text-slate-300 hover:bg-white/5 hover:text-white transition-colors flex items-center gap-3 rounded-xl" style={{ padding: '10px 12px' }}>
              <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">
                <ChevronDown size={14} className="-rotate-90" />
              </div>
              Profile Settings
            </button>
            <button className="w-full text-left text-sm text-rose-400 hover:bg-rose-500/10 transition-colors flex items-center gap-3 rounded-xl" style={{ padding: '10px 12px' }}>
               <div className="w-8 h-8 rounded-lg bg-rose-500/10 flex items-center justify-center">
                <ShieldAlert size={14} />
              </div>
              Sign Out
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TopbarProfile;
