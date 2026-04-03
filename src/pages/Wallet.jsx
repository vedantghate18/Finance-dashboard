import { motion } from "framer-motion";
import { CreditCard, Plus, Navigation, Copy, Check, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { useState } from "react";

const cards = [
  { id: 1, type: "Visa",       last4: "4242", expiry: "12/28", balance: "$45,210.00", gradient: "from-[#0ea5e9] via-[#6366f1] to-[#8b5cf6]" },
  { id: 2, type: "Mastercard", last4: "8821", expiry: "08/26", balance: "$12,450.50", gradient: "from-[#f43f5e] via-[#ec4899] to-[#8b5cf6]" },
];

const recentActivity = [
  { name: "Netflix",          amount: -15.99,   date: "Today",     icon: ArrowUpRight,   pos: false },
  { name: "Stripe Payout",    amount: 4500.00,  date: "Yesterday", icon: ArrowDownRight, pos: true  },
  { name: "Apple Store",      amount: -199.99,  date: "Apr 2",     icon: ArrowUpRight,   pos: false },
  { name: "Freelance Income", amount: 2000.00,  date: "Apr 1",     icon: ArrowDownRight, pos: true  },
];

const contacts = [
  { id: 1, name: "Emma",    img: "https://i.pravatar.cc/150?img=5"  },
  { id: 2, name: "James",   img: "https://i.pravatar.cc/150?img=12" },
  { id: 3, name: "Sofia",   img: "https://i.pravatar.cc/150?img=20" },
  { id: 4, name: "Lucas",   img: "https://i.pravatar.cc/150?img=33" },
];

export default function Wallet() {
  const [copied, setCopied] = useState(false);
  const [amount, setAmount] = useState("");

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-[1600px] mx-auto w-full flex flex-col gap-8" style={{ padding: '32px 32px 80px 32px' }}>

      {/* ── Balance Hero ─────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-[#0b1730]/80 backdrop-blur-sm border border-white/5 rounded-3xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6"
        style={{ padding: '28px' }}
      >
        <div>
          <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Available Balance</p>
          <h2 className="text-5xl font-bold text-white tracking-tight">$57,660<span className="text-slate-400 text-3xl">.50</span></h2>
          <div className="flex items-center gap-2 mt-4">
            <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 px-3 py-1.5 rounded-full">
              <ArrowDownRight size={13} /> +$6,500.00 this month
            </span>
          </div>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          <button 
            className="rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 text-white font-semibold text-sm transition-colors"
            style={{ padding: '12px 24px' }}
          >
            Add Funds
          </button>
          <button 
            className="rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-[#050b1a] font-bold text-sm transition-all shadow-lg shadow-cyan-500/25"
            style={{ padding: '12px 24px' }}
          >
            Withdraw
          </button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* ── Left: Cards + Activity ─────────────────────── */}
        <div className="lg:col-span-2 flex flex-col gap-8">

          {/* Cards row */}
          <div>
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-4 px-1">My Cards</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {cards.map((card, i) => (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className={`relative h-44 rounded-3xl bg-gradient-to-br ${card.gradient} overflow-hidden cursor-pointer group shadow-2xl`}
                  style={{ padding: '24px' }}
                >
                  {/* Glossy sheen */}
                  <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-black/20 pointer-events-none" />
                  {/* Ring decorations */}
                  <div className="absolute -right-8 -top-8 w-40 h-40 border border-white/20 rounded-full group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute -right-2 -top-2 w-24 h-24 border border-white/15 rounded-full group-hover:scale-110 transition-transform duration-700 delay-75" />

                  <div className="relative z-10 flex items-start justify-between mb-auto">
                    <CreditCard size={24} className="text-white/90" />
                    <span className="text-white/80 font-bold text-sm">{card.type}</span>
                  </div>

                  <div className="relative z-10 mt-10">
                    <p className="text-white/60 text-xs font-medium tracking-[0.2em] mb-1">•••• •••• •••• {card.last4}</p>
                    <div className="flex items-end justify-between mt-3">
                      <div>
                        <p className="text-white/60 text-[10px] uppercase tracking-widest mb-0.5">Balance</p>
                        <p className="text-white font-bold text-lg">{card.balance}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-white/60 text-[10px] uppercase tracking-widest mb-0.5">Expires</p>
                        <p className="text-white font-semibold text-sm">{card.expiry}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* Add card slot */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="h-44 rounded-3xl border-2 border-dashed border-white/10 hover:border-cyan-500/40 hover:bg-cyan-500/[0.03] transition-all flex flex-col items-center justify-center gap-3 cursor-pointer text-slate-500 hover:text-cyan-400 group"
              >
                <div className="w-10 h-10 rounded-full bg-white/5 group-hover:bg-cyan-400/10 flex items-center justify-center transition-colors">
                  <Plus size={20} />
                </div>
                <span className="text-sm font-semibold">Add New Card</span>
              </motion.div>
            </div>
          </div>

          {/* Recent activity */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="bg-[#0b1730]/80 backdrop-blur-sm border border-white/5 rounded-3xl overflow-hidden"
          >
            <div className="border-b border-white/5" style={{ padding: '24px 28px 16px 28px' }}>
              <h3 className="text-base font-bold text-white">Recent Activity</h3>
              <p className="text-sm text-slate-400 mt-0.5">Latest transactions on this wallet</p>
            </div>
            <div className="divide-y divide-white/[0.04]">
              {recentActivity.map((tx, i) => {
                const Icon = tx.icon;
                return (
                  <div key={i} className="flex items-center gap-4 hover:bg-white/[0.02] transition-colors" style={{ padding: '16px 28px' }}>
                    <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${tx.pos ? "bg-emerald-500/10 text-emerald-400" : "bg-rose-500/10 text-rose-400"}`}>
                      <Icon size={18} strokeWidth={2} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-white">{tx.name}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{tx.date}</p>
                    </div>
                    <p className={`text-sm font-bold ${tx.pos ? "text-emerald-400" : "text-white"}`}>
                      {tx.pos ? "+" : "-"}${Math.abs(tx.amount).toFixed(2)}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* ── Right: Transfer Widget ────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="bg-[#0b1730]/80 backdrop-blur-sm border border-white/5 rounded-3xl flex flex-col gap-6 h-fit"
          style={{ padding: '28px' }}
        >
          <div>
            <h3 className="text-base font-bold text-white">Quick Transfer</h3>
            <p className="text-sm text-slate-400 mt-0.5">Send to a contact instantly</p>
          </div>

          {/* Contact avatars */}
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Recent Contacts</p>
            <div className="grid grid-cols-4 gap-2">
              {contacts.map((c) => (
                <button key={c.id} className="flex flex-col items-center gap-2 group">
                  <div className="w-12 h-12 rounded-full ring-2 ring-transparent group-hover:ring-cyan-400/50 transition-all p-[2px] bg-white/5">
                    <img src={c.img} alt={c.name} className="w-full h-full object-cover rounded-full opacity-80 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <span className="text-[11px] text-slate-400 group-hover:text-white transition-colors font-medium">{c.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Account */}
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">From Account</p>
            <div className="flex items-center justify-between bg-white/[0.04] border border-white/10 rounded-2xl" style={{ padding: '12px 16px' }}>
              <div>
                <p className="text-sm font-bold text-white">Main Checking</p>
                <p className="text-xs text-slate-500 mt-0.5">•••• 4242</p>
              </div>
              <button onClick={handleCopy} className="p-2 rounded-lg hover:bg-white/10 transition-colors text-slate-400 hover:text-white">
                {copied ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
              </button>
            </div>
          </div>

          {/* Amount input */}
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Amount</p>
            <div className="flex items-center bg-[#050b1a] border border-white/10 focus-within:border-cyan-500/50 transition-colors rounded-2xl" style={{ padding: '12px 16px' }}>
              <span className="text-xl font-bold text-slate-500 mr-2">$</span>
              <input
                type="number"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="bg-transparent outline-none text-2xl font-bold text-white w-full placeholder-slate-700"
              />
            </div>
          </div>

          <button className="w-full flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-400 active:scale-[0.98] text-[#050b1a] font-bold py-3.5 rounded-2xl transition-all shadow-lg shadow-cyan-500/20">
            <Navigation size={17} strokeWidth={2.5} />
            Send Transfer
          </button>
        </motion.div>

      </div>
    </div>
  );
}
