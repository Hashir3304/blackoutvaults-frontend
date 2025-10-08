"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Lock, Mail, Loader2 } from "lucide-react";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { useRouter } from "next/navigation";
import app from "@/lib/firebase";

/* ===========================================================
   🧠 BLACKOUT VAULTS — LOGIN PAGE
   =========================================================== */

export default function LoginPage() {
  const auth = getAuth(app);
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.push("/dashboard");
    } catch (err: any) {
      console.error("Login error:", err);
      setError("Invalid credentials or network error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-black via-[#0a0a0a] to-[#1a1a1a] relative overflow-hidden text-white">
      {/* === BACKGROUND GLOW === */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,215,0,0.1),transparent_70%)] pointer-events-none" />

      {/* === LOGIN CARD === */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-md p-8 rounded-3xl border border-yellow-500/20 bg-black/70 backdrop-blur-xl shadow-[0_0_40px_rgba(255,215,0,0.15)]"
      >
        <h1 className="text-3xl font-bold text-yellow-400 text-center mb-2 tracking-wider">
          Welcome Back
        </h1>
        <p className="text-gray-400 text-center mb-8">
          Sign in to your Blackout Vaults account
        </p>

        <form onSubmit={handleLogin} className="space-y-6">
          {/* EMAIL */}
          <div>
            <label className="block text-sm text-gray-300 mb-2">Email</label>
            <div className="flex items-center gap-3 bg-black/50 border border-yellow-500/20 rounded-xl px-4 py-3 focus-within:ring-2 focus-within:ring-yellow-400/40 transition-all">
              <Mail className="text-yellow-400 w-5 h-5" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent text-white outline-none text-sm placeholder-gray-500"
                placeholder="you@example.com"
              />
            </div>
          </div>

          {/* PASSWORD */}
          <div>
            <label className="block text-sm text-gray-300 mb-2">Password</label>
            <div className="flex items-center gap-3 bg-black/50 border border-yellow-500/20 rounded-xl px-4 py-3 focus-within:ring-2 focus-within:ring-yellow-400/40 transition-all">
              <Lock className="text-yellow-400 w-5 h-5" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent text-white outline-none text-sm placeholder-gray-500"
                placeholder="••••••••"
              />
            </div>
          </div>

          {/* ERROR */}
          {error && (
            <p className="text-red-400 text-sm text-center bg-red-900/30 py-2 rounded-md">
              {error}
            </p>
          )}

          {/* SUBMIT */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            type="submit"
            disabled={loading}
            className="w-full py-3 mt-4 rounded-xl bg-yellow-400 text-black font-bold hover:bg-yellow-300 transition shadow-[0_0_25px_rgba(255,215,0,0.4)] flex items-center justify-center"
          >
            {loading ? (
              <Loader2 className="animate-spin w-5 h-5" />
            ) : (
              "Login"
            )}
          </motion.button>
        </form>

        {/* LINKS */}
        <div className="text-center text-sm text-gray-400 mt-8">
          <p>
            Don’t have an account?{" "}
            <Link
              href="/auth/register"
              className="text-yellow-400 hover:text-yellow-300"
            >
              Create one
            </Link>
          </p>
          <p className="mt-2">
            <Link
              href="/forgot-password"
              className="text-yellow-500 hover:text-yellow-300"
            >
              Forgot Password?
            </Link>
          </p>
        </div>
      </motion.div>

      {/* === AMBIENT PARTICLE LIGHTS === */}
      <AnimatedParticles />
    </div>
  );
}

/* ===========================================================
   ✨ ANIMATED PARTICLES
   =========================================================== */
function AnimatedParticles() {
  const dots = Array.from({ length: 40 });
  return (
    <div className="absolute inset-0 overflow-hidden opacity-20 pointer-events-none">
      {dots.map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-[6px] h-[6px] rounded-full bg-yellow-400/70 blur-[2px]"
          initial={{
            x: Math.random() * 800 - 400,
            y: Math.random() * 600 - 300,
            scale: Math.random() * 0.5 + 0.5,
          }}
          animate={{
            y: [null, Math.random() * -60],
            opacity: [0.6, 0.9, 0.6],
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
