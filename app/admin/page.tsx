"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

/* ================================================
   🛡️ BLACKOUT VAULTS ADMIN DASHBOARD
   ================================================ */
export default function AdminDashboard() {
  const [stats, setStats] = useState({ users: 0, scans: 0, revenue: "$0" });
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:10000/admin")
      .then((res) => res.json())
      .then((data) => {
        setStats({
          users: data.users,
          scans: data.active_scans,
          revenue: data.revenue,
        });
        setLoading(false);
      })
      .catch((err) => console.error("Failed to load admin stats", err));
  }, []);

  return (
    <main className="min-h-screen bg-black text-white px-10 py-10">
      <h1 className="text-5xl font-bold mb-6 text-yellow-400">
        ⚙️ Blackout Vaults Admin Panel
      </h1>

      {loading ? (
        <p className="text-gray-400">Loading dashboard...</p>
      ) : (
        <>
          {/* === TOP CARDS === */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <StatCard title="Total Users" value={stats.users.toString()} />
            <StatCard title="Active Scans" value={stats.scans.toString()} />
            <StatCard title="Revenue" value={stats.revenue} />
          </div>

          {/* === LIVE STATUS === */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-zinc-900 p-8 rounded-2xl shadow-lg border border-yellow-400/30"
          >
            <h2 className="text-2xl font-semibold text-yellow-300 mb-3">
              🔍 Live System Feed
            </h2>
            <p className="text-gray-400 mb-4 text-sm">
              Recent actions, scans, and system messages.
            </p>
            <div className="bg-black rounded-xl border border-zinc-800 p-4 h-60 overflow-y-auto">
              {logs.length === 0 ? (
                <p className="text-gray-500">No recent log data available.</p>
              ) : (
                logs.map((log, i) => (
                  <div key={i} className="border-b border-zinc-800 py-2">
                    <p className="text-sm text-gray-300">{log.message}</p>
                  </div>
                ))
              )}
            </div>
          </motion.div>

          {/* === REPORTS === */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-12 bg-zinc-900 p-8 rounded-2xl shadow-lg border border-yellow-400/30"
          >
            <h2 className="text-2xl font-semibold text-yellow-300 mb-3">
              📄 Latest Reports
            </h2>
            <div className="overflow-x-auto">
              <table className="min-w-full bg-black text-sm border border-zinc-800">
                <thead>
                  <tr className="text-yellow-400 border-b border-zinc-700">
                    <th className="p-3 text-left">Email</th>
                    <th className="p-3 text-left">Status</th>
                    <th className="p-3 text-left">Generated</th>
                  </tr>
                </thead>
                <tbody>
                  {[...Array(5)].map((_, i) => (
                    <tr key={i} className="border-b border-zinc-800 hover:bg-zinc-950">
                      <td className="p-3">user{i + 1}@blackoutvaults.com</td>
                      <td className="p-3 text-green-400">✅ Cleaned</td>
                      <td className="p-3">
                        {new Date().toLocaleDateString()} {new Date().toLocaleTimeString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          <footer className="mt-16 text-center text-gray-500 text-sm">
            © 2025 Blackout Vaults — Powered by HK Global Holdings Inc.
          </footer>
        </>
      )}
      <BackgroundAura />
    </main>
  );
}

/* ================================================
   📊 STAT CARD COMPONENT
   ================================================ */
function StatCard({ title, value }: { title: string; value: string }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-zinc-900 rounded-2xl border border-yellow-400/30 p-6 text-center"
    >
      <p className="text-gray-400 text-sm mb-2">{title}</p>
      <h3 className="text-3xl font-bold text-yellow-300">{value}</h3>
    </motion.div>
  );
}

/* ================================================
   🌌 BACKGROUND VISUAL EFFECT
   ================================================ */
function BackgroundAura() {
  return (
    <motion.div
      className="absolute inset-0 bg-gradient-to-b from-yellow-950/10 via-black to-black blur-3xl"
      initial={{ opacity: 0 }}
      animate={{ opacity: 0.6 }}
      transition={{ duration: 2 }}
    />
  );
}
