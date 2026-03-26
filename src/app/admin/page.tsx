"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Users, DollarSign, Database, Trophy, PlayCircle, Heart, ShieldCheck, CheckSquare, XSquare } from "lucide-react";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("draws"); // draws, users, charities, winners
  const [runningDraw, setRunningDraw] = useState(false);
  const [lastDraw, setLastDraw] = useState<any>(null);

  const executeMonthlyDraw = async () => {
    setRunningDraw(true);
    setTimeout(() => {
      setLastDraw({
        month: "April 2026",
        pool: "$14,500",
        winners: { match5: 0, match4: 12, match3: 45 },
        numbers: [12, 34, 42, 18, 5]
      });
      setRunningDraw(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 font-sans p-6 md:p-12">
      <div className="max-w-6xl mx-auto space-y-8">
        <header className="flex justify-between items-end">
          <div>
            <h1 className="text-4xl font-outfit font-bold mb-2">Admin Control</h1>
            <p className="text-zinc-400">Complete platform management suite.</p>
          </div>
        </header>

        {/* Top Analytics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl flex flex-col">
            <Users className="text-zinc-500 mb-4" />
            <h3 className="text-sm text-zinc-400 mb-1">Total Subscribers</h3>
            <p className="text-2xl font-bold">1,204</p>
          </div>
          <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl flex flex-col">
            <Database className="text-emerald-500 mb-4" />
            <h3 className="text-sm text-emerald-400/80 mb-1">Total Pool Share</h3>
            <p className="text-2xl font-bold text-emerald-400">$24,080</p>
          </div>
          <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl flex flex-col">
            <DollarSign className="text-rose-500 mb-4" />
            <h3 className="text-sm text-rose-400/80 mb-1">Charities Supported</h3>
            <p className="text-2xl font-bold text-rose-400">$12,040</p>
          </div>
          <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl flex flex-col">
            <Trophy className="text-amber-500 mb-4" />
            <h3 className="text-sm text-amber-400/80 mb-1">Jackpot Rollover</h3>
            <p className="text-2xl font-bold text-amber-400">$18,500</p>
          </div>
        </div>

        {/* Admin Navigation */}
        <div className="flex gap-4 border-b border-zinc-800 pb-2 overflow-x-auto scrollbar-hide">
          <button onClick={() => setActiveTab("draws")} className={`px-4 py-2 font-medium transition-colors ${activeTab === 'draws' ? 'text-indigo-400 border-b-2 border-indigo-400' : 'text-zinc-500 hover:text-zinc-300'}`}>Monthly Draws</button>
          <button onClick={() => setActiveTab("users")} className={`px-4 py-2 font-medium transition-colors ${activeTab === 'users' ? 'text-indigo-400 border-b-2 border-indigo-400' : 'text-zinc-500 hover:text-zinc-300'}`}>User Management</button>
          <button onClick={() => setActiveTab("charities")} className={`px-4 py-2 font-medium transition-colors ${activeTab === 'charities' ? 'text-indigo-400 border-b-2 border-indigo-400' : 'text-zinc-500 hover:text-zinc-300'}`}>Charity Directory</button>
          <button onClick={() => setActiveTab("winners")} className={`px-4 py-2 font-medium transition-colors ${activeTab === 'winners' ? 'text-indigo-400 border-b-2 border-indigo-400' : 'text-zinc-500 hover:text-zinc-300'}`}>Winner Verification</button>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl min-h-[400px]">
          <AnimatePresence mode="wait">
            
            {activeTab === 'draws' && (
              <motion.div key="draws" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
                <h2 className="text-2xl font-bold font-outfit mb-6">Draw Management Engine</h2>
                <div className="flex flex-col md:flex-row items-center gap-6 mb-8">
                  <button onClick={executeMonthlyDraw} disabled={runningDraw} className="px-8 py-4 bg-white text-black font-semibold rounded-xl flex items-center gap-2 hover:scale-105 transition-all disabled:opacity-50 disabled:hover:scale-100">
                    <PlayCircle className="w-5 h-5" />
                    {runningDraw ? "Calculating Winners..." : "Run Monthly Draw (Simulation)"}
                  </button>
                  <p className="text-sm text-zinc-400">Applies 40/35/25 payout split logic to active subscribers automatically.</p>
                </div>

                {lastDraw && (
                  <div className="pt-8 border-t border-zinc-800">
                    <h3 className="text-xl font-bold mb-4 text-emerald-400">Draw Results: {lastDraw.month}</h3>
                    <p className="mb-4">Generated Pool: <strong>{lastDraw.pool}</strong></p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="bg-zinc-950 p-4 rounded-xl border border-amber-500/30">
                        <p className="text-sm text-zinc-400 mb-1">5 Matches (Jackpot)</p>
                        <p className="text-2xl font-bold text-amber-500 font-outfit">{lastDraw.winners.match5} <span className="text-sm text-zinc-500">winners</span></p>
                        {lastDraw.winners.match5 === 0 && <p className="text-xs text-rose-400 mt-2">Rolling over to next month</p>}
                      </div>
                      <div className="bg-zinc-950 p-4 rounded-xl border border-indigo-500/30">
                        <p className="text-sm text-zinc-400 mb-1">4 Matches</p>
                        <p className="text-2xl font-bold text-indigo-400 font-outfit">{lastDraw.winners.match4} <span className="text-sm text-zinc-500">winners</span></p>
                      </div>
                      <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800">
                        <p className="text-sm text-zinc-400 mb-1">3 Matches</p>
                        <p className="text-2xl font-bold text-white font-outfit">{lastDraw.winners.match3} <span className="text-sm text-zinc-500">winners</span></p>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {activeTab === 'users' && (
              <motion.div key="users" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
                <h2 className="text-2xl font-bold font-outfit mb-6">User & Subscription Management</h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-zinc-950 text-zinc-500">
                      <tr>
                        <th className="px-4 py-3 rounded-tl-lg">Email</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3">Plan</th>
                        <th className="px-4 py-3 rounded-tr-lg">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-800 text-zinc-300">
                      <tr>
                        <td className="px-4 py-4 truncate max-w-[200px]">demo@gmail.com</td>
                        <td className="px-4 py-4"><span className="px-2 py-1 bg-emerald-500/10 text-emerald-400 rounded-md">Active</span></td>
                        <td className="px-4 py-4">Monthly ($19)</td>
                        <td className="px-4 py-4"><button className="text-indigo-400 hover:text-indigo-300">Edit Profile</button></td>
                      </tr>
                    </tbody>
                  </table>
                  <p className="text-zinc-500 text-xs mt-4">Connect to Supabase `profiles` table to populate</p>
                </div>
              </motion.div>
            )}

            {activeTab === 'winners' && (
              <motion.div key="winners" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
                <h2 className="text-2xl font-bold font-outfit mb-6">Proof Verification & Payouts</h2>
                <div className="grid grid-cols-1 gap-4">
                  <div className="bg-zinc-950 border border-zinc-800 p-4 rounded-xl flex items-center justify-between">
                    <div>
                      <h4 className="font-bold mb-1">john.d@example.com <span className="text-zinc-500 font-normal">| Match 4 ($385.00)</span></h4>
                      <a href="#" className="text-sm text-indigo-400 hover:underline flex items-center gap-1"><ShieldCheck className="w-4 h-4"/> View Proof Screenshot</a>
                    </div>
                    <div className="flex gap-2">
                      <button className="p-2 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 rounded-lg transition-colors"><CheckSquare className="w-5 h-5"/></button>
                      <button className="p-2 bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 rounded-lg transition-colors"><XSquare className="w-5 h-5"/></button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'charities' && (
              <motion.div key="charities" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold font-outfit">Manage Charities</h2>
                  <button className="px-4 py-2 bg-white text-black font-semibold rounded-lg hover:bg-zinc-200 transition-colors">Add New Charity</button>
                </div>
                <div className="bg-zinc-950 border border-zinc-800 p-6 rounded-xl">
                  <p className="text-zinc-400 mb-2">Charities Directory linked to `public.charities`.</p>
                  <p className="text-sm text-zinc-500">Content additions will immediately reflect on the public `/charities` page.</p>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
