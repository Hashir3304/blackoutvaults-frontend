"use client";

import { motion } from "framer-motion";

/* ===========================================================
   ⏳ LOADING SPINNER — GOLD PULSE ANIMATION
   =========================================================== */

export default function LoadingSpinner({ label }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center h-[60vh] text-yellow-400">
      <motion.div
        className="relative w-16 h-16"
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
      >
        <motion.span
          className="absolute inset-0 rounded-full border-4 border-yellow-400/40 border-t-yellow-400 shadow-[0_0_25px_rgba(255,215,0,0.3)]"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        />
      </motion.div>

      <p className="mt-6 text-sm text-yellow-300 animate-pulse">
        {label || "Loading your data..."}
      </p>
    </div>
  );
}
