"use client";

import { useState } from "react";
import { PlusCircle, Target, Award, HeartHandshake, CheckCircle2, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

// Mock data (Since we don't have DB access yet, this fakes the state)
const mockScores = [
  { id: 1, score: 38, date: "2026-03-24" },
  { id: 2, score: 32, date: "2026-03-18" },
  { id: 3, score: 41, date: "2026-03-10" },
  { id: 4, score: 36, date: "2026-02-28" },
];

export default function UserDashboard() {
  const [scores, setScores] = useState(mockScores);
  const [newScore, setNewScore] = useState("");
  const isSubscribed = true; // Assuming active sub for UI purposes

  const handleAddScore = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseInt(newScore);
    if (!val || val < 1 || val > 45) return;

    setScores(prev => {
      // Keep only last 4 + our new 1 = 5
      const newHistory = [{ id: Date.now(), score: val, date: new Date().toISOString().split('T')[0] }, ...prev];
      return newHistory.slice(0, 5);
    });
    setNewScore("");
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 font-sans p-6 md:p-12">
      <div className="max-w-6xl mx-auto space-y-8">
        
        <nav className="mb-4">
          <Link href="/" className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition group text-sm font-medium">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Home
          </Link>
        </nav>

        {/* Header section */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
          <div>
            <h1 className="text-4xl font-outfit font-bold mb-2">My Dashboard</h1>
            <p className="text-zinc-400">Welcome back.</p>
          </div>
          <div className="mt-4 md:mt-0 flex items-center gap-3 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full font-medium">
            <CheckCircle2 className="w-5 h-5" />
            Active Subscription (Monthly)
          </div>
        </header>

        <div className="grid md:grid-cols-12 gap-8">
          
          {/* Main Content Area (Scores) */}
          <div className="md:col-span-8 space-y-8">
            <motion.div initial={{opacity: 0, y: 10}} animate={{opacity: 1, y: 0}} className="bg-zinc-900/50 border border-zinc-800 rounded-3xl p-8">
              <h2 className="text-2xl font-bold font-outfit mb-6 flex items-center gap-3">
                <Target className="text-indigo-400" />
                Latest Scores
              </h2>
              
              <form onSubmit={handleAddScore} className="flex gap-4 mb-8">
                <input 
                  type="number"
                  min="1" max="45"
                  required
                  value={newScore}
                  onChange={(e) => setNewScore(e.target.value)}
                  placeholder="Enter Stableford Score (1-45)"
                  className="flex-1 bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                  disabled={!isSubscribed}
                />
                <button 
                  type="submit"
                  disabled={!isSubscribed || !newScore}
                  className="px-6 py-3 bg-white text-black font-semibold rounded-xl flex items-center gap-2 hover:bg-zinc-200 transition-colors disabled:opacity-50"
                >
                  <PlusCircle className="w-5 h-5" /> Add
                </button>
              </form>

              <div className="space-y-3 relative">
                <div className="absolute left-6 top-6 bottom-6 w-0.5 bg-zinc-800"></div>
                {scores.map((s, idx) => (
                  <motion.div 
                    initial={{opacity: 0, x: -10}} animate={{opacity: 1, x: 0}} transition={{delay: idx * 0.1}}
                    key={s.id} 
                    className="flex justify-between items-center p-4 pl-12 relative bg-zinc-950/50 rounded-xl border border-zinc-800/50"
                  >
                    <div className="absolute left-[22px] top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-indigo-500"></div>
                    <span className="text-zinc-400">{s.date}</span>
                    <span className="text-2xl font-bold font-outfit">{s.score} <span className="text-sm font-normal text-zinc-500">pts</span></span>
                  </motion.div>
                ))}
                {scores.length === 0 && <p className="text-center text-zinc-500 py-4">No scores yet. Start logging!</p>}
              </div>
            </motion.div>
          </div>

          {/* Right Sidebar */}
          <div className="md:col-span-4 space-y-8">
            
            <motion.div initial={{opacity: 0, y: 10}} animate={{opacity: 1, y: 0}} transition={{delay: 0.1}} className="bg-zinc-900/50 border border-zinc-800 rounded-3xl p-6">
              <h2 className="text-xl font-bold font-outfit mb-4 flex items-center gap-3">
                <HeartHandshake className="text-rose-400" />
                Your Impact
              </h2>
              <div className="bg-zinc-950/50 p-4 rounded-xl border border-zinc-800 relative overflow-hidden">
                <div className="absolute right-0 top-0 w-32 h-32 bg-rose-500/10 blur-3xl"></div>
                <p className="text-sm text-zinc-400 mb-1">Supported Charity</p>
                <div className="text-lg font-bold mb-4">The First Tee</div>
                <p className="text-sm text-zinc-400 mb-1">Contribution Rate</p>
                <div className="text-2xl font-bold text-rose-400">15% <span className="text-sm text-zinc-500">of subscription</span></div>
                <button className="mt-6 w-full py-2 bg-zinc-800 hover:bg-zinc-700 text-sm font-medium rounded-lg transition-colors">
                  Change Charity
                </button>
              </div>
            </motion.div>

            <motion.div initial={{opacity: 0, y: 10}} animate={{opacity: 1, y: 0}} transition={{delay: 0.2}} className="bg-zinc-900/50 border border-zinc-800 rounded-3xl p-6">
              <h2 className="text-xl font-bold font-outfit mb-4 flex items-center gap-3">
                <Award className="text-amber-400" />
                Participation & Wins
              </h2>
              <div className="space-y-4">
                <div className="flex justify-between pb-4 border-b border-zinc-800">
                  <span className="text-zinc-400">Upcoming Draw</span>
                  <span className="font-bold">April 1st, 2026</span>
                </div>
                <div className="flex justify-between pb-4 border-b border-zinc-800">
                  <span className="text-zinc-400">Total Winnings</span>
                  <span className="font-bold text-amber-400">$0.00</span>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </div>
  );
}
