"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Heart } from "lucide-react";

const mockCharities = [
  { id: 1, name: "The First Tee", desc: "Impacting the lives of young people by providing educational programs that build character through golf.", img: "https://images.unsplash.com/photo-1593111774240-d529f12cf416", impact: "$12,400" },
  { id: 2, name: "Golfers Against Cancer", desc: "Raising funds for cancer research through the national networking of the golfing community.", img: "https://images.unsplash.com/photo-1535139262971-c5184570f812", impact: "$8,900" },
  { id: 3, name: "PGA HOPE", desc: "Introducing golf to Veterans to enhance their physical, mental, social and emotional well-being.", img: "https://images.unsplash.com/photo-1587151711096-23c51f92c11c", impact: "$15,250" },
];

export default function CharitiesPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 font-sans p-6 md:p-12">
      <nav className="mb-12">
        <Link href="/" className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition group">
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" /> Back to Home
        </Link>
      </nav>

      <div className="max-w-6xl mx-auto space-y-12">
        <header className="max-w-2xl">
          <h1 className="text-4xl md:text-5xl font-outfit font-bold mb-4">Our Charity Partners</h1>
          <p className="text-zinc-400 text-lg leading-relaxed">
            Every subscription contributes a minimum of 10% to the charity of your choice. Explore the organizations making a difference.
          </p>
        </header>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mockCharities.map((charity, i) => (
            <motion.div 
              key={charity.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden group hover:border-rose-500/50 transition-colors"
            >
              <div className="h-48 w-full bg-zinc-800 relative overflow-hidden">
                <img src={charity.img + "?auto=format&fit=crop&q=80&w=600"} alt={charity.name} className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent" />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold font-outfit">{charity.name}</h3>
                </div>
                <p className="text-zinc-400 text-sm leading-relaxed mb-6 h-20">
                  {charity.desc}
                </p>
                <div className="flex items-center justify-between mt-auto pt-6 border-t border-zinc-800">
                  <div>
                    <p className="text-xs text-zinc-500 mb-1">Community Impact</p>
                    <p className="font-bold text-rose-400 flex items-center gap-1.5"><Heart className="w-4 h-4" /> {charity.impact}</p>
                  </div>
                  <button className="p-2 bg-zinc-800 hover:bg-zinc-700 rounded-full transition-colors">
                    <ExternalLink className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
