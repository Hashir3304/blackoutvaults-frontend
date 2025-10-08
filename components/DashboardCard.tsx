"use client";

import { motion } from "framer-motion";
import { Shield, Lock, Database, Activity, ArrowRight } from "lucide-react";

interface DashboardCardProps {
  title: string;
  status: string;
  details: string;
  reportUrl?: string;
  index?: number;
}

/* ===========================================================
   🧠 DASHBOARD CARD — PRIVACY REPORT VISUAL
   =========================================================== */

export default function DashboardCard({
  title,
  status,
  details,
  reportUrl,
  index = 0,
}: DashboardCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="p-6 rounded-2xl bg-gradient-to-br from-[#0a0a0a] to-[#111] border border-yellow-500/20 shadow-[0_0_40px_rgba(255,215,0,0.2)] hover:shadow-[0_0_60px_rgba(255,215,0,0.4)] transition-all duration-500"
    >
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-yellow-400 font-bold text-lg">{title}</h3>
        <StatusBadge status={status} />
      </div>

      <p className="text-gray-400 text-sm leading-relaxed mb-4">{details}</p>

      {reportUrl && (
        <a
          href={reportUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-yellow-400 hover:text-yellow-300 font-semibold transition-all"
        >
          View Report <ArrowRight className="w-4 h-4" />
        </a>
      )}
    </motion.div>
  );
}

/* ===========================================================
   🟢 STATUS BADGE COMPONENT
   =========================================================== */
function StatusBadge({ status }: { status: string }) {
  let color = "text-yellow-400 border-yellow-400/40";
  if (status === "Active") color = "text-green-400 border-green-400/40";
  if (status === "Error") color = "text-red-400 border-red-400/40";
  if (status === "Pending") color = "text-gray-400 border-gray-400/40";

  return (
    <span
      className={`px-3 py-1 text-xs font-bold rounded-full border ${color}`}
    >
      {status}
    </span>
  );
}
