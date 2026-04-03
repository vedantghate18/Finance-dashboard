import { useLocation } from "react-router-dom";
import { LayoutDashboard, Wallet, ArrowLeftRight, BarChart3, Settings } from "lucide-react";
import SidebarHeader from "./sidebarHeader";
import SidebarNavItem from "./sidebarNavItem";
import SidebarFooter from "./sidebarFooter";
import { motion } from "framer-motion";

const navItems = [
  { title: "Dashboard",    path: "/dashboard",    icon: LayoutDashboard },
  { title: "Transactions", path: "/transactions", icon: ArrowLeftRight },
  { title: "Wallet",       path: "/wallet",       icon: Wallet },
  { title: "Analytics",    path: "/analytics",    icon: BarChart3 },
  { title: "Settings",     path: "/settings",     icon: Settings },
];

const Sidebar = () => {
  const location = useLocation();

  return (
    <motion.aside
      initial={{ x: -240, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="w-[240px] h-full bg-[#060c18] border border-white/[0.04] rounded-2xl flex flex-col shrink-0 relative z-50 shadow-[2px_0_20px_rgba(0,0,0,0.4)]"
    >
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/[0.04] via-transparent to-purple-500/[0.04] pointer-events-none" />

      {/* Top: Logo + Nav */}
      <div className="flex flex-col flex-1 min-h-0 px-3 pt-5 gap-6 relative z-10">
        <div className="px-2">
          <SidebarHeader />
        </div>

        <nav className="flex flex-col gap-0.5">
          <p className="text-[10px] font-bold text-slate-600 uppercase tracking-widest px-3 mb-2">
            Navigation
          </p>
          {navItems.map((item, index) => (
            <SidebarNavItem
              key={item.title}
              title={item.title}
              path={item.path}
              icon={item.icon}
              active={location.pathname === item.path}
              index={index}
            />
          ))}
        </nav>
      </div>

      {/* Bottom: Footer */}
      <div className="px-3 pb-4 relative z-10">
        <SidebarFooter />
      </div>
    </motion.aside>
  );
};

export default Sidebar;
