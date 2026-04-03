import { Search } from "lucide-react";

const TopSearch = () => {
  return (
    <div className="flex items-center gap-2 bg-white/[0.04] border border-white/[0.07] hover:border-white/15 focus-within:border-cyan-400/30 focus-within:bg-white/[0.06] rounded-xl px-3 py-2 w-[220px] transition-all duration-200">
      <Search size={15} className="text-slate-500 shrink-0" />
      <input
        type="text"
        placeholder="Search..."
        className="bg-transparent outline-none text-sm text-white placeholder:text-slate-600 w-full"
      />
    </div>
  );
};

export default TopSearch;
