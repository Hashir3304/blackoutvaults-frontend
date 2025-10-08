"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import axios from "axios";
import { ShieldCheck, Loader2, Lock } from "lucide-react";

export default function EliteScanCenter() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleScan = async () => {
    if (!email) return;
    setLoading(true);
    try {
      const res = await axios.post("https://blackoutvaults-backend.onrender.com/api/scan", { email });
      setResult(res.data);
    } catch {
      setResult({ error: "Connection failed. Please try again." });
    }
    setLoading(false);
  };

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-black via-neutral-900 to-black text-white">
      {/* --- Glowing animated orb background --- */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0.2, 0.4, 0.2], scale: [1, 1.3, 1] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-yellow-500/10"
      />

      {/* --- Vault Frame --- */}
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="z-10 p-8 rounded-3xl bg-black/60 backdrop-blur-lg border border-yellow-500/30 shadow-2xl w-[90%] max-w-xl text-center"
      >
        <motion.h1
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          className="text-4xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-200 bg-clip-text text-transparent mb-4"
        >
          BLACKOUT VAULTS
        </motion.h1>
        <p className="text-gray-400 mb-8">
          Perform a deep privacy scan across leaked data networks and hidden breaches.
        </p>

        <div className="flex items-center justify-center mb-6">
          <input
            type="email"
            placeholder="Enter your email..."
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-2/3 px-4 py-3 bg-neutral-800 text-white rounded-l-lg border border-yellow-600/40 focus:outline-none"
          />
          <button
            onClick={handleScan}
            disabled={loading}
            className="bg-yellow-500 text-black px-6 py-3 rounded-r-lg font-semibold hover:bg-yellow-400 transition"
          >
            {loading ? <Loader2 className="animate-spin mx-auto" /> : "Start Scan"}
          </button>
        </div>

        {result && !result.error && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-neutral-900/70 p-6 rounded-xl border border-yellow-600/30"
          >
            <ShieldCheck className="text-yellow-400 mx-auto mb-3" size={40} />
            <h2 className="text-2xl font-semibold mb-2">Privacy Score</h2>
            <p className="text-yellow-400 text-4xl font-bold mb-2">{result.score ?? 0}%</p>
            <p className="text-gray-400 mb-4">{result.message ?? "Scan complete"}</p>
            {result.report_url && (
              <a
                href={result.report_url}
                target="_blank"
                className="inline-block px-5 py-2 bg-yellow-500 text-black rounded-lg hover:bg-yellow-400 transition"
              >
                View Full Report
              </a>
            )}
          </motion.div>
        )}

        {result?.error && <p className="text-red-500 mt-4">{result.error}</p>}
      </motion.div>

      <footer className="absolute bottom-6 text-gray-500 text-sm">
        ⚡ Powered by HK © 2025 Blackout Vaults
      </footer>
    </main>
  );
}
