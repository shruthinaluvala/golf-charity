"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, HeartPulse, Trophy, Target } from "lucide-react";

export default function Home() {
  return (
    <main className="flex-1 w-full bg-zinc-950 min-h-screen text-zinc-50 overflow-hidden font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 w-full flex items-center justify-between px-8 py-6 z-50 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-900">
        <div className="font-outfit font-bold text-2xl tracking-tighter">SwingForGood</div>
        <div className="space-x-8">
          <Link href="#how-it-works" className="text-zinc-400 hover:text-white transition">Concept</Link>
          <Link href="/charities" className="text-zinc-400 hover:text-white transition">Charities</Link>
          <Link href="/login" className="px-6 py-2.5 bg-zinc-100 text-zinc-950 rounded-full font-medium hover:bg-white transition-all shadow-xl shadow-zinc-100/10">
            Sign In
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-4 pt-32">
        <div className="absolute inset-0 top-1/4 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05)_0%,transparent_70%)] pointer-events-none" />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="z-10 max-w-4xl"
        >
          <h1 className="text-6xl md:text-8xl font-outfit font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-500 tracking-tight leading-tight mb-8">
            Meaningful play.<br />Real world impact.
          </h1>
          <p className="text-xl md:text-2xl text-zinc-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            Track your golf scores, unlock monthly prize pools, and support the charities you love. A subscription that gives back.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link href="/signup" className="group flex items-center gap-3 px-8 py-4 bg-zinc-100 text-zinc-950 rounded-full text-lg font-medium hover:scale-105 transition-transform">
              Start Your Subscription
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </motion.div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-32 px-4 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12">
          <motion.div 
            whileHover={{ y: -10 }}
            className="p-8 rounded-3xl bg-zinc-900/50 border border-zinc-800 backdrop-blur-sm"
          >
            <div className="w-14 h-14 bg-rose-500/20 rounded-2xl flex items-center justify-center mb-6 text-rose-500">
              <HeartPulse className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-outfit font-bold mb-4">Choose a Cause</h3>
            <p className="text-zinc-400 leading-relaxed">A portion of your monthly subscription goes directly to a partnered charity of your choice. You play, they benefit.</p>
          </motion.div>

          <motion.div 
            whileHover={{ y: -10 }}
            className="p-8 rounded-3xl bg-zinc-900/50 border border-zinc-800 backdrop-blur-sm"
          >
            <div className="w-14 h-14 bg-indigo-500/20 rounded-2xl flex items-center justify-center mb-6 text-indigo-400">
              <Target className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-outfit font-bold mb-4">Log 5 Scores</h3>
            <p className="text-zinc-400 leading-relaxed">Enter your latest Stableford scores. The system tracks your rolling last 5 valid entries automatically.</p>
          </motion.div>

          <motion.div 
            whileHover={{ y: -10 }}
            className="p-8 rounded-3xl bg-zinc-900/50 border border-zinc-800 backdrop-blur-sm"
          >
            <div className="w-14 h-14 bg-amber-500/20 rounded-2xl flex items-center justify-center mb-6 text-amber-500">
              <Trophy className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-outfit font-bold mb-4">Win Monthly Prizes</h3>
            <p className="text-zinc-400 leading-relaxed">Match 3, 4, or 5 of your scores in the random monthly draw to claim cash rewards from the global prize pool.</p>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
