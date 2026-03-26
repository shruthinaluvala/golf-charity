"use client";

import { motion } from "framer-motion";
import { Link } from "lucide-react";
import { useState } from "react";
import { CheckCircle2, UploadCloud, FileImage, ShieldCheck } from "lucide-react";

export default function WinnerVerification() {
  const [file, setFile] = useState<File | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const isEligible = true; // In real app, check DB if they have a pending prize

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;
    
    // In real app, this would use Supabase Storage mapping to their winner ID
    // const { data, error } = await supabase.storage.from('proofs').upload(`user_id/${file.name}`, file)
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-zinc-950 text-zinc-50 font-sans p-6 md:p-12 flex flex-col items-center justify-center">
        <motion.div initial={{scale:0.9, opacity:0}} animate={{scale:1, opacity:1}} className="max-w-md text-center bg-zinc-900 border border-zinc-800 p-8 rounded-3xl">
          <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex mx-auto items-center justify-center mb-6">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold font-outfit mb-4">Proof Submitted</h2>
          <p className="text-zinc-400 mb-8">Your score screenshot has been uploaded successfully. Our admin team will review it shortly. Keep an eye on your email for payout updates!</p>
          <a href="/dashboard" className="px-6 py-3 bg-white text-black font-semibold rounded-xl inline-block hover:bg-zinc-200 transition-colors">
            Return to Dashboard
          </a>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 font-sans p-6 md:p-12">
      <div className="max-w-3xl mx-auto space-y-12 mt-12">
        <header>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/10 border border-amber-500/20 text-amber-500 rounded-full font-medium mb-4 text-sm">
            <ShieldCheck className="w-4 h-4" /> Action Required
          </div>
          <h1 className="text-4xl font-outfit font-bold mb-4">Winner Verification</h1>
          <p className="text-zinc-400 text-lg">Congratulations on winning! To claim your payout from the prize pool, please upload a screenshot from your golf club's official scoring app verifying your winning scores.</p>
        </header>

        {isEligible ? (
          <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl">
            <form onSubmit={handleUpload} className="space-y-8 flex flex-col items-center">
              
              <label htmlFor="proof" className="w-full relative shrink-0">
                <div className={`w-full border-2 border-dashed ${file ? 'border-indigo-500 bg-indigo-500/5' : 'border-zinc-700 hover:bg-zinc-800 bg-zinc-950'} rounded-2xl p-12 flex flex-col items-center justify-center cursor-pointer transition-colors`}>
                  
                  {file ? (
                    <>
                      <FileImage className="w-12 h-12 text-indigo-400 mb-4" />
                      <p className="text-lg font-bold truncate max-w-[200px]">{file.name}</p>
                      <p className="text-sm text-zinc-500 mt-2">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                    </>
                  ) : (
                    <>
                      <UploadCloud className="w-12 h-12 text-zinc-500 mb-4" />
                      <p className="text-lg font-bold">Click to upload screenshot</p>
                      <p className="text-sm text-zinc-500 mt-2">JPEG, PNG, or PDF up to 5MB</p>
                    </>
                  )}
                  
                  <input id="proof" type="file" required accept="image/png, image/jpeg, application/pdf" className="sr-only" onChange={(e) => e.target.files && setFile(e.target.files[0])} />
                </div>
              </label>

              <button type="submit" disabled={!file} className="w-full md:w-auto px-12 py-4 bg-white disabled:opacity-50 disabled:hover:scale-100 text-black font-semibold rounded-xl hover:scale-105 transition-transform flex items-center justify-center gap-2">
                Submit For Review
              </button>
            </form>
          </div>
        ) : (
          <div className="bg-rose-500/10 border border-rose-500/20 p-6 rounded-2xl text-rose-400">
            You currently have no pending winnings requiring verification. Check back after the next monthly draw!
          </div>
        )}
      </div>
    </div>
  );
}
