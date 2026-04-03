import { useLocation } from "react-router-dom";
import TopSearch from "./TopbarSearch";
import TopbarNotification from "./TopbarNotification";
import TopbarProfile from "./TopbarProfile";

const titleMap = {
  '/dashboard':    { title: 'Dashboard',    sub: 'Overview of your finances' },
  '/transactions': { title: 'Transactions', sub: 'Manage transaction history' },
  '/wallet':       { title: 'Wallet',       sub: 'Cards and balances' },
  '/analytics':    { title: 'Analytics',    sub: 'Trends and projections' },
  '/settings':     { title: 'Settings',     sub: 'Account preferences' },
};

const Topbar = () => {
  const location = useLocation();
  const page = titleMap[location.pathname] || { title: 'Overview', sub: '' };

  return (
    <header className="h-[64px] shrink-0 px-6 flex items-center justify-between border-b border-white/[0.05] bg-transparent">
      <div>
        <h1 className="text-base font-bold text-white leading-tight">{page.title}</h1>
        <p className="text-xs text-slate-500 font-medium mt-0.5">{page.sub}</p>
      </div>
      <div className="flex items-center gap-3">
        <TopSearch />
        <TopbarNotification />
        <div className="w-px h-5 bg-white/10" />
        <TopbarProfile />
      </div>
    </header>
  );
};

export default Topbar;
