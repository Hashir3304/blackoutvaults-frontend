"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Link from "next/link";

/* ============================================================
   🕶️ BLACKOUT VAULTS - ELITE FRONTEND PAGE
   ============================================================ */
export default function HomePage() {
  return (
    <main className="min-h-screen bg-black text-gray-100 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Floating Background */}
      <AnimatedParticles />

      {/* === Hero Section === */}
      <section className="relative z-10 text-center px-6">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6"
        >
          Blackout Vaults
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="max-w-2xl mx-auto text-lg md:text-xl text-gray-400"
        >
          Your privacy. <span className="text-yellow-400">Professionally handled.</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="mt-10 flex flex-col md:flex-row items-center justify-center gap-5"
        >
          <Link href="/scan">
            <button className="bg-yellow-500 hover:bg-yellow-400 text-black font-bold px-8 py-3 rounded-full text-lg shadow-lg transition">
              Free Privacy Scan
            </button>
          </Link>
          <Link href="/pricing">
            <button className="border border-gray-500 hover:border-yellow-400 text-gray-300 px-8 py-3 rounded-full text-lg transition">
              View Plans
            </button>
          </Link>
        </motion.div>
      </section>

      {/* === Features === */}
      <section className="relative z-10 mt-32 px-8 max-w-5xl w-full">
        <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">Why Choose Blackout Vaults?</h2>
        <div className="grid md:grid-cols-3 gap-10">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="p-6 rounded-2xl bg-gradient-to-b from-gray-900/70 to-gray-800/30 border border-gray-700/30 hover:border-yellow-400/40 shadow-xl"
            >
              <div className="text-yellow-400 text-3xl mb-3">{f.icon}</div>
              <h3 className="text-xl font-semibold mb-2 text-white">{f.title}</h3>
              <p className="text-gray-400 text-sm">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* === CTA === */}
      <section className="relative z-10 mt-32 text-center">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-3xl md:text-5xl font-bold mb-6"
        >
          Protect Your Digital Life Today
        </motion.h2>
        <p className="max-w-xl mx-auto text-gray-400 mb-10">
          Sign up now and take control of your personal data — before it’s too late.
        </p>
        <Link href="/scan">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-yellow-500 hover:bg-yellow-400 text-black font-bold px-10 py-4 rounded-full text-lg shadow-lg"
          >
            Start My Scan →
          </motion.button>
        </Link>
      </section>

      {/* === Footer === */}
      <footer className="relative z-10 mt-40 pb-10 text-center text-sm text-gray-500">
        <p>© {new Date().getFullYear()} Blackout Vaults. All Rights Reserved.</p>
        <p className="text-xs mt-2">Powered by HK Global Holdings Inc.</p>
      </footer>
    </main>
  );
}

/* ============================================================
   ⚡ ANIMATED PARTICLES (SAFE FOR SSR)
   ============================================================ */
function AnimatedParticles() {
  const [dots, setDots] = useState<
    { id: number; x: number; y: number; scale: number }[]
  >([]);

  useEffect(() => {
    const d = Array.from({ length: 60 }, (_, i) => ({
      id: i,
      x: Math.random() * 1000 - 500,
      y: Math.random() * 700 - 350,
      scale: Math.random() * 0.5 + 0.5,
    }));
    setDots(d);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden opacity-20 pointer-events-none">
      {dots.map((dot) => (
        <motion.div
          key={dot.id}
          className="absolute w-[6px] h-[6px] rounded-full bg-yellow-400/70 blur-[3px]"
          initial={{ x: dot.x, y: dot.y, scale: dot.scale }}
          animate={{
            y: [dot.y, dot.y - 60],
            opacity: [0.3, 0.9, 0.3],
          }}
          transition={{
            duration: 3 + Math.random() * 3,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />
      ))}
    </div>
  );
}

/* ============================================================
   💡 FEATURES CONTENT
   ============================================================ */
const features = [
  {
    icon: "🔒",
    title: "Real-Time Privacy Monitoring",
    desc: "Constantly scans data leaks and breach lists to find your information exposure.",
  },
  {
    icon: "🧠",
    title: "AI-Driven Reputation Engine",
    desc: "Smart algorithms analyze and clean up your digital footprint across the internet.",
  },
  {
    icon: "📊",
    title: "Comprehensive Privacy Reports",
    desc: "Detailed insights delivered straight to your inbox or WhatsApp — automatically.",
  },
  {
    icon: "💬",
    title: "WhatsApp Alerts",
    desc: "Instant breach alerts and follow-ups sent securely to your verified number.",
  },
  {
    icon: "🌍",
    title: "Global Coverage",
    desc: "Your data protection isn’t limited by borders — we monitor globally recognized sources.",
  },
  {
    icon: "⚙️",
    title: "Fully Automated Backend",
    desc: "Powered by FastAPI + Firebase + Stripe + Twilio — secure, scalable, and fast.",
  },
];
