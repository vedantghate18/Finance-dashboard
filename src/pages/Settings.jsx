import { User, Bell, Lock, Globe, CreditCard, Shield, Camera, ChevronRight, Check } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const tabs = [
  { key: "profile",       label: "Profile",       icon: User },
  { key: "notifications", label: "Notifications", icon: Bell },
  { key: "security",      label: "Security",      icon: Lock },
  { key: "preferences",   label: "Preferences",   icon: Globe },
  { key: "billing",       label: "Billing",       icon: CreditCard },
];

const Toggle = ({ label, sub, defaultOn = false }) => {
  const [on, setOn] = useState(defaultOn);
  return (
    <div className="flex items-center justify-between border-b border-white/5 last:border-0" style={{ padding: '16px 0' }}>
      <div>
        <p className="text-sm font-semibold text-white">{label}</p>
        {sub && <p className="text-xs text-slate-400 mt-0.5">{sub}</p>}
      </div>
      <button
        onClick={() => setOn(!on)}
        className={`relative w-11 h-6 rounded-full transition-all duration-300 shrink-0 ${on ? "bg-cyan-500 shadow-[0_0_12px_rgba(34,211,238,0.4)]" : "bg-white/10"}`}
      >
        <span
          className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all duration-300 ${on ? "left-6" : "left-1"}`}
        />
      </button>
    </div>
  );
};

const currencies = ["USD ($)", "EUR (€)", "GBP (£)", "JPY (¥)", "INR (₹)"];

export default function Settings() {
  const [activeTab, setActiveTab] = useState("profile");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="max-w-[1600px] mx-auto w-full flex flex-col gap-8" style={{ padding: '32px 32px 80px 32px' }}>

      <div className="flex flex-col lg:flex-row gap-8 items-start">

        {/* ── Sidebar tabs ──────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full lg:w-56 bg-[#0b1730]/80 backdrop-blur-sm border border-white/5 rounded-3xl flex flex-col items-stretch gap-1 shrink-0"
          style={{ padding: '12px' }}
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex items-center gap-3 rounded-xl text-sm font-semibold transition-all duration-200 text-left ${
                  active
                    ? "bg-white/[0.07] text-white border border-white/[0.08]"
                    : "text-slate-400 hover:text-white hover:bg-white/[0.04] border border-transparent"
                }`}
                style={{ padding: '10px 12px' }}
              >
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors ${active ? "bg-cyan-400/15 text-cyan-300" : "bg-white/5 text-slate-400"}`}>
                  <Icon size={15} strokeWidth={active ? 2.5 : 2} />
                </div>
                {tab.label}
                {active && <ChevronRight size={14} className="ml-auto text-slate-400" />}
              </button>
            );
          })}
        </motion.div>

        {/* ── Content panel ─────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.05 }}
          className="flex-1 bg-[#0b1730]/80 backdrop-blur-sm border border-white/5 rounded-3xl overflow-hidden min-h-[520px]"
        >
          <AnimatePresence mode="wait">

            {/* ── Profile ── */}
            {activeTab === "profile" && (
              <motion.div
                key="profile"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                style={{ padding: '32px' }}
              >
                <div className="mb-7">
                  <h2 className="text-xl font-bold text-white">Profile Information</h2>
                  <p className="text-sm text-slate-400 mt-1">Update your personal details and public profile.</p>
                </div>

                {/* Avatar */}
                <div className="flex items-center gap-5 mb-8 pb-8 border-b border-white/5">
                  <div className="relative">
                    <div className="w-20 h-20 rounded-2xl ring-2 ring-cyan-400/30 overflow-hidden">
                      <img src="https://i.pravatar.cc/150?img=68" alt="Profile" className="w-full h-full object-cover" />
                    </div>
                    <button className="absolute -bottom-1.5 -right-1.5 w-7 h-7 bg-cyan-500 hover:bg-cyan-400 rounded-full flex items-center justify-center shadow-lg shadow-cyan-500/30 transition-colors">
                      <Camera size={13} className="text-black" />
                    </button>
                  </div>
                  <div>
                    <p className="text-base font-bold text-white">Alex Morgan</p>
                    <p className="text-xs text-slate-400 mt-1">JPG, GIF or PNG. Max 2MB.</p>
                    <button className="mt-2 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors">Change photo</button>
                  </div>
                </div>

                {/* Form */}
                <form className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-2xl" onSubmit={(e) => e.preventDefault()}>
                  {[
                    { label: "First Name", value: "Alex",                    col: 1 },
                    { label: "Last Name",  value: "Morgan",                  col: 1 },
                    { label: "Email Address", value: "alex@obsidianhub.com", col: 2 },
                    { label: "Phone",      value: "+1 (555) 000-1234",       col: 1 },
                    { label: "Location",   value: "New York, USA",           col: 1 },
                  ].map((field) => (
                    <div key={field.label} className={field.col === 2 ? "md:col-span-2" : ""}>
                      <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">{field.label}</label>
                      <input
                        type="text"
                        defaultValue={field.value}
                        className="w-full bg-[#050b1a] border border-white/10 focus:border-cyan-500/50 focus:shadow-[0_0_0_3px_rgba(34,211,238,0.07)] rounded-xl text-sm text-white outline-none transition-all placeholder-slate-600"
                        style={{ padding: '12px 16px' }}
                      />
                    </div>
                  ))}
                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Bio</label>
                    <textarea
                      rows={3}
                      defaultValue="Pro investor focused on long-term wealth accumulation."
                      className="w-full bg-[#050b1a] border border-white/10 focus:border-cyan-500/50 rounded-xl text-sm text-white outline-none transition-all resize-none"
                      style={{ padding: '12px 16px' }}
                    />
                  </div>
                </form>

                <div className="flex items-center gap-3 mt-8">
                  <button
                    onClick={handleSave}
                    className={`flex items-center gap-2 rounded-xl font-bold text-sm transition-all ${
                      saved
                        ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/20"
                        : "bg-cyan-500 hover:bg-cyan-400 text-[#050b1a] shadow-lg shadow-cyan-500/20"
                    }`}
                    style={{ padding: '10px 24px' }}
                  >
                    {saved ? <><Check size={15} /> Saved!</> : "Save Changes"}
                  </button>
                  <button className="rounded-xl border border-white/10 text-slate-400 hover:text-white hover:bg-white/5 font-semibold text-sm transition-all" style={{ padding: '10px 24px' }}>
                    Cancel
                  </button>
                </div>
              </motion.div>
            )}

            {/* ── Notifications ── */}
            {activeTab === "notifications" && (
              <motion.div
                key="notifications"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                style={{ padding: '32px' }}
              >
                <div className="mb-7">
                  <h2 className="text-xl font-bold text-white">Notification Preferences</h2>
                  <p className="text-sm text-slate-400 mt-1">Choose what updates you want to receive.</p>
                </div>
                <div className="max-w-xl">
                  <Toggle label="Transaction Alerts"     sub="Get notified for every transaction above $50"        defaultOn={true} />
                  <Toggle label="Low Balance Warning"    sub="Alert when balance drops below your set threshold"   defaultOn={true} />
                  <Toggle label="Weekly Summary Email"   sub="Receive a digest of your weekly spending"            defaultOn={false} />
                  <Toggle label="AI Insight Alerts"      sub="New personalized savings tips from our AI engine"    defaultOn={true} />
                  <Toggle label="Promotional Emails"     sub="Updates about new features and offers"               defaultOn={false} />
                  <Toggle label="Security Notifications" sub="Login attempts and suspicious activity alerts"        defaultOn={true} />
                </div>
              </motion.div>
            )}

            {/* ── Security ── */}
            {activeTab === "security" && (
              <motion.div
                key="security"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                style={{ padding: '32px' }}
              >
                <div className="mb-7">
                  <h2 className="text-xl font-bold text-white">Security Settings</h2>
                  <p className="text-sm text-slate-400 mt-1">Keep your account safe and secure.</p>
                </div>
                <div className="flex flex-col gap-5 max-w-xl">
                  {/* Change password */}
                  <div className="bg-white/[0.03] border border-white/[0.07] rounded-2xl flex flex-col gap-4" style={{ padding: '20px' }}>
                    <h3 className="text-sm font-bold text-white">Change Password</h3>
                    {["Current Password", "New Password", "Confirm Password"].map((p) => (
                      <div key={p}>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">{p}</label>
                        <input type="password" placeholder="••••••••" className="w-full bg-[#050b1a] border border-white/10 focus:border-cyan-500/50 rounded-xl text-sm text-white outline-none transition-all" style={{ padding: '10px 16px' }} />
                      </div>
                    ))}
                    <button className="self-start bg-cyan-500 hover:bg-cyan-400 text-[#050b1a] rounded-xl text-sm font-bold transition-all" style={{ padding: '10px 20px' }}>
                      Update Password
                    </button>
                  </div>

                  {/* 2FA */}
                  <div className="bg-white/[0.03] border border-white/[0.07] rounded-2xl flex items-center justify-between gap-4" style={{ padding: '20px' }}>
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-purple-400/10 rounded-xl text-purple-400 mt-0.5">
                        <Shield size={18} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-white">Two-Factor Authentication</p>
                        <p className="text-xs text-slate-400 mt-0.5">Add an extra layer of security to your account.</p>
                      </div>
                    </div>
                    <button className="shrink-0 rounded-xl border border-purple-400/30 text-purple-400 font-semibold text-sm hover:bg-purple-400/10 transition-colors" style={{ padding: '8px 16px' }}>
                      Enable
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* ── Preferences ── */}
            {activeTab === "preferences" && (
              <motion.div
                key="preferences"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                style={{ padding: '32px' }}
              >
                <div className="mb-7">
                  <h2 className="text-xl font-bold text-white">App Preferences</h2>
                  <p className="text-sm text-slate-400 mt-1">Customize your experience.</p>
                </div>
                <div className="max-w-xl flex flex-col gap-6">
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Display Currency</label>
                    <select className="w-full bg-[#050b1a] border border-white/10 focus:border-cyan-500/50 rounded-xl text-sm text-white outline-none transition-all cursor-pointer" style={{ padding: '12px 16px' }}>
                      {currencies.map((c) => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Language</label>
                    <select className="w-full bg-[#050b1a] border border-white/10 focus:border-cyan-500/50 rounded-xl text-sm text-white outline-none transition-all cursor-pointer" style={{ padding: '12px 16px' }}>
                      {["English (US)", "French", "Spanish", "German"].map((l) => <option key={l}>{l}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Date Format</label>
                    <div className="flex flex-wrap gap-2">
                      {["MM/DD/YYYY", "DD/MM/YYYY", "YYYY-MM-DD"].map((f, i) => (
                        <button key={f} className={`rounded-xl text-sm font-semibold border transition-all ${i === 0 ? "bg-cyan-500/10 border-cyan-500/30 text-cyan-400" : "bg-white/5 border-white/10 text-slate-400 hover:text-white"}`} style={{ padding: '8px 16px' }}>
                          {f}
                        </button>
                      ))}
                    </div>
                  </div>
                  <Toggle label="Compact Mode"       sub="Reduce spacing to show more data on screen"    defaultOn={false} />
                  <Toggle label="Show Balance"       sub="Display portfolio balance on the dashboard"    defaultOn={true} />
                  <Toggle label="Animated Charts"   sub="Enable smooth chart animations on load"         defaultOn={true} />
                </div>
              </motion.div>
            )}

            {/* ── Billing ── */}
            {activeTab === "billing" && (
              <motion.div
                key="billing"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                style={{ padding: '32px' }}
              >
                <div className="mb-7">
                  <h2 className="text-xl font-bold text-white">Billing & Plan</h2>
                  <p className="text-sm text-slate-400 mt-1">Manage your subscription and payment methods.</p>
                </div>

                {/* Current plan */}
                <div className="max-w-xl flex flex-col gap-5">
                  <div className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 rounded-2xl flex items-center justify-between gap-4" style={{ padding: '20px' }}>
                    <div>
                      <p className="text-xs text-indigo-300 font-bold uppercase tracking-wider mb-1">Current Plan</p>
                      <p className="text-xl font-bold text-white">Free Tier</p>
                      <p className="text-xs text-slate-400 mt-1">Limited to 100 transactions/month</p>
                    </div>
                    <button className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-bold text-sm rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-indigo-500/20" style={{ padding: '10px 20px' }}>
                      Upgrade →
                    </button>
                  </div>

                  {/* Payment method */}
                  <div className="bg-white/[0.03] border border-white/[0.07] rounded-2xl" style={{ padding: '20px' }}>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-sm font-bold text-white">Payment Method</h3>
                      <button className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold transition-colors">Add new</button>
                    </div>
                    <div className="flex items-center gap-3 rounded-xl bg-white/5 border border-white/10" style={{ padding: '12px' }}>
                      <CreditCard size={20} className="text-slate-300" />
                      <div>
                        <p className="text-sm font-semibold text-white">Visa •••• 4242</p>
                        <p className="text-xs text-slate-500">Expires 12/28</p>
                      </div>
                      <span className="ml-auto text-[11px] font-bold text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 rounded-full" style={{ padding: '4px 8px' }}>Default</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
