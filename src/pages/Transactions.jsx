import useStore from "../store/useStore";
import { useState, useMemo } from "react";
import { Search, Filter, Plus, Trash2, ArrowUpRight, ArrowDownRight, DollarSign, Wallet, ShoppingBag, Coffee, Home as HomeIcon, Zap, MoreHorizontal, ArrowRightLeft } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const getCategoryIcon = (category) => {
  switch (category?.toLowerCase()) {
    case 'shopping': return <ShoppingBag size={16} />;
    case 'food': return <Coffee size={16} />;
    case 'housing': return <HomeIcon size={16} />;
    case 'utilities': return <Zap size={16} />;
    case 'income': return <DollarSign size={16} />;
    default: return <Wallet size={16} />;
  }
};

const Transactions = () => {
  const { transactions, deleteTransaction, role } = useStore();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("All");

  const filteredData = useMemo(() => {
    return transactions.filter(tx => {
      const matchesSearch = tx.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFilter = filterType === "All" || 
        (filterType === "Income" && tx.amount > 0) || 
        (filterType === "Expense" && tx.amount < 0);
      return matchesSearch && matchesFilter;
    });
  }, [transactions, searchTerm, filterType]);

  const { totalIncome, totalExpense, net } = useMemo(() => {
    let inc = 0, exp = 0;
    transactions.forEach(t => {
      if (t.amount > 0) inc += t.amount;
      else exp += Math.abs(t.amount);
    });
    return { totalIncome: inc, totalExpense: exp, net: inc - exp };
  }, [transactions]);

  return (
    <div className="max-w-[1600px] mx-auto w-full flex flex-col gap-10" style={{ padding: '32px 32px 80px 32px' }}>
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">Transactions</h1>
          <p className="text-slate-400 mt-1">Review and manage your detailed transaction history.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            className="rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white font-semibold text-sm transition-colors"
            style={{ padding: '10px 20px' }}
          >
            Add Funds
          </button>
          <button 
            className="rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white font-semibold text-sm transition-colors"
            style={{ padding: '10px 20px' }}
          >
            Withdraw
          </button>
          {role === "Admin" && (
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-[0_0_20px_rgba(34,211,238,0.3)] rounded-xl font-semibold transition-all"
              style={{ padding: '10px 20px' }}
            >
              <Plus size={18} strokeWidth={2.5} />
              <span>New Transaction</span>
            </motion.button>
          )}
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-[#0b1730]/50 backdrop-blur-xl border border-white/5 rounded-3xl relative overflow-hidden group" style={{ padding: '32px' }}>
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-emerald-500/20 transition-all duration-500" />
          <div className="flex items-center gap-4 relative z-10">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <ArrowDownRight size={24} />
            </div>
            <div>
              <p className="text-slate-400 text-sm font-medium">Total Income</p>
              <h3 className="text-2xl font-bold text-white mt-1">+${totalIncome.toLocaleString()}</h3>
            </div>
          </div>
        </div>
        
        <div className="bg-[#0b1730]/50 backdrop-blur-xl border border-white/5 rounded-3xl relative overflow-hidden group" style={{ padding: '32px' }}>
          <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/10 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-rose-500/20 transition-all duration-500" />
          <div className="flex items-center gap-4 relative z-10">
            <div className="w-12 h-12 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400">
              <ArrowUpRight size={24} />
            </div>
            <div>
              <p className="text-slate-400 text-sm font-medium">Total Expenses</p>
              <h3 className="text-2xl font-bold text-white mt-1">-${totalExpense.toLocaleString()}</h3>
            </div>
          </div>
        </div>

        <div className="bg-[#0b1730]/50 backdrop-blur-xl border border-white/5 rounded-3xl relative overflow-hidden group" style={{ padding: '32px' }}>
          <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-cyan-500/20 transition-all duration-500" />
          <div className="flex items-center gap-4 relative z-10">
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
              <ArrowRightLeft size={24} />
            </div>
            <div>
              <p className="text-slate-400 text-sm font-medium">Net Flow</p>
              <h3 className="text-2xl font-bold text-white mt-1">${net.toLocaleString()}</h3>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#0b1730]/60 backdrop-blur-xl border border-white/5 rounded-3xl overflow-hidden shadow-2xl">
        {/* Controls */}
        <div className="border-b border-white/5 flex flex-col md:flex-row justify-between gap-4" style={{ padding: '32px' }}>
          <div className="flex items-center gap-3 bg-[#050b1a] border border-white/10 rounded-xl px-4 py-3 w-full md:max-w-md focus-within:border-cyan-500/50 focus-within:shadow-[0_0_15px_rgba(34,211,238,0.1)] transition-all">
            <Search size={18} className="text-slate-400" />
            <input
              type="text"
              placeholder="Search by vendor or category..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-transparent outline-none text-sm text-white w-full placeholder-slate-500"
            />
          </div>
          <div className="flex gap-2 p-1 bg-white/5 rounded-xl border border-white/5">
            {["All", "Income", "Expense"].map(type => (
              <button
                key={type}
                onClick={() => setFilterType(type)}
                className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all duration-300 ${filterType === type ? "bg-cyan-500 text-[#050b1a] shadow-lg shadow-cyan-500/30" : "bg-transparent text-slate-400 hover:text-white hover:bg-white/5"}`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Table list */}
        <div className="overflow-x-auto w-full">
          {filteredData.length > 0 ? (
            <table className="w-full text-left border-collapse min-w-[800px]">
              <thead>
                <tr className="text-slate-400 text-xs uppercase tracking-wider bg-white/[0.02]">
                  <th className="px-10 py-7 font-semibold w-[35%]">Transaction details</th>
                  <th className="px-10 py-7 font-semibold w-[20%]">Category</th>
                  <th className="px-10 py-7 font-semibold w-[20%]">Date</th>
                  <th className="px-10 py-7 font-semibold text-right w-[15%]">Amount</th>
                  {role === "Admin" && <th className="px-10 py-7 font-semibold text-right w-[10%]">Actions</th>}
                </tr>
              </thead>
              <tbody>
                <AnimatePresence>
                  {filteredData.map((tx, idx) => (
                    <motion.tr 
                      key={tx.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -20, transition: { duration: 0.2 } }}
                      transition={{ delay: idx * 0.03, type: "spring", stiffness: 300, damping: 30 }}
                      className="border-b border-white/5 hover:bg-white/[0.03] group transition-colors"
                    >
                      <td className="px-10 py-7">
                        <div className="flex items-center gap-5">
                          <div className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 ${tx.amount > 0 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-slate-700/50 text-slate-300'}`}>
                             {getCategoryIcon(tx.category)}
                          </div>
                          <div>
                            <p className="text-white font-semibold text-[15px]">{tx.name}</p>
                            <p className="text-xs text-slate-500 mt-1">Completed</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-10 py-7">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-slate-300">
                          {tx.category}
                        </span>
                      </td>
                      <td className="px-10 py-7 text-slate-400 text-[15px] font-medium">{tx.date}</td>
                      <td className={`px-10 py-7 text-right text-[15px] font-bold tracking-wide ${tx.amount > 0 ? 'text-emerald-400' : 'text-white'}`}>
                        {tx.amount > 0 ? '+' : ''}${Math.abs(tx.amount).toLocaleString(undefined, {minimumFractionDigits: 2})}
                      </td>
                      {role === "Admin" && (
                        <td className="px-10 py-7 text-right">
                          <div className="flex items-center justify-end gap-2">
                             <button className="text-slate-500 hover:text-white transition-colors p-2 rounded-lg hover:bg-white/10 opacity-0 group-hover:opacity-100">
                               <MoreHorizontal size={18} />
                             </button>
                             <button 
                               onClick={() => deleteTransaction(tx.id)}
                               className="text-slate-500 hover:text-rose-400 hover:bg-rose-400/10 transition-colors p-2 rounded-lg opacity-0 group-hover:opacity-100"
                               title="Delete Transaction"
                             >
                               <Trash2 size={18} />
                             </button>
                          </div>
                        </td>
                      )}
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          ) : (
            <motion.div 
               initial={{ opacity: 0 }} animate={{ opacity: 1 }}
               className="py-24 text-center flex flex-col items-center"
            >
              <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-6 border border-white/10">
                <Filter size={32} className="text-slate-500" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">No transactions found</h3>
              <p className="text-slate-400 max-w-sm">We couldn't find any transactions matching your current filters and search term.</p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Transactions;
