"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Lock } from "lucide-react";
import { motion } from "framer-motion";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    // Prevent actual network request if keys are not configured
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL.includes("placeholder")) {
      console.warn("Bypassing Auth: No Supabase keys configured.");
      setTimeout(() => router.push("/dashboard"), 300);
      return;
    }

    try {
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/dashboard`,
        }
      });

      if (authError) {
        setError(authError.message);
        setLoading(false);
        return;
      }
      
      router.push("/dashboard");
    } catch (err: any) {
      console.warn("Supabase fetch failed. Bypassing auth flow for local testing.", err);
      router.push("/dashboard");
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center p-4 text-zinc-50 font-sans relative overflow-hidden">
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-indigo-500/10 blur-[100px] pointer-events-none rounded-full" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-rose-500/10 blur-[100px] pointer-events-none rounded-full" />

      <Link href="/" className="absolute top-8 left-8 text-zinc-400 hover:text-white transition font-outfit font-bold text-xl">
        SwingForGood
      </Link>
      
      <motion.div initial={{opacity:0, scale:0.95}} animate={{opacity:1, scale:1}} className="z-10 w-full max-w-md bg-zinc-900/40 border border-zinc-800 p-8 rounded-3xl backdrop-blur-xl">
        <h1 className="text-3xl font-bold font-outfit mb-2">Subscribe & Join</h1>
        <p className="text-zinc-400 mb-8">Create your account to start making an impact.</p>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-xl mb-6 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSignup} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2">Email Address</label>
            <input 
              type="email" required
              value={email} onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
              placeholder="you@email.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2">Create Password</label>
            <input 
              type="password" required minLength={8}
              value={password} onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
              placeholder="Min 8 characters"
            />
          </div>

          <div className="flex gap-4 pt-4">
            <label className="relative flex-1 cursor-pointer">
              <input type="radio" name="plan" defaultChecked className="peer sr-only" />
              <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-950 peer-checked:border-indigo-500 peer-checked:bg-indigo-500/10 transition-all text-center">
                <p className="font-bold text-lg">$19 <span className="text-xs text-zinc-500">/mo</span></p>
                <p className="text-xs text-zinc-400 mt-1">Monthly</p>
              </div>
            </label>
            <label className="relative flex-1 cursor-pointer">
              <input type="radio" name="plan" className="peer sr-only" />
              <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-950 peer-checked:border-rose-500 peer-checked:bg-rose-500/10 transition-all text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-rose-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-bl-lg">SAVE 20%</div>
                <p className="font-bold text-lg">$180 <span className="text-xs text-zinc-500">/yr</span></p>
                <p className="text-xs text-zinc-400 mt-1">Annually</p>
              </div>
            </label>
          </div>
          
          <button 
            type="submit" disabled={loading}
            className="w-full mt-6 bg-white text-black font-semibold rounded-xl px-4 py-3.5 flex justify-center items-center gap-2 hover:bg-zinc-200 transition-colors disabled:opacity-50"
          >
            {loading ? "Creating Account..." : "Continue to Payment"}
            {!loading && <Lock className="w-4 h-4 ml-1" />}
          </button>
        </form>

        <p className="mt-8 text-center text-zinc-400 text-sm">
          Already a subscriber? <Link href="/login" className="text-white font-medium hover:underline">Sign In</Link>
        </p>
      </motion.div>
    </div>
  );
}
