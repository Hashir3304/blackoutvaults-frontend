"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { User, Mail, Lock, Loader2 } from "lucide-react";
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
import { useRouter } from "next/navigation";
import app from "@/lib/firebase";

/* ===========================================================
   🧠 BLACKOUT VAULTS — REGISTER PAGE
   =========================================================== */

export default function RegisterPage() {
  const auth = getAuth(app);
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    setLoading(true);
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      router.push("/dashboard");
    } catch (err: any) {
      console.error("Signup error:", err);
      setError("Unable to create account. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-black via-[#0a0a0a] to-[#1a1a1a] text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,215,0,0.08),transparent_70%)] pointer-events-none" />

      {/* CARD */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-md p-8 rounded-3xl border border-yellow-500/20 bg-black/70 backdrop-blur-xl shadow-[0_0_40px_rgba(255,215,0,0.15)]"
      >
        <h1 className="text-3xl font-bold text-yellow-400 text-center mb-2 tracking-wider">
          Create Account
        </h1>
        <p className="text-gray-400 text-center mb-8">
          Join the Blackout Vaults privacy revolution.
        </p>

        <form onSubmit={handleRegister} className="space-y-6">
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

          {/* CONFIRM PASSWORD */}
          <div>
            <label className="block text-sm text-gray-300 mb-2">
              Confirm Password
            </label>
            <div className="flex items-center gap-3 bg-black/50 border border-yellow-500/20 rounded-xl px-4 py-3 focus-within:ring-2 focus-within:ring-yellow-400/40 transition-all">
              <User className="text-yellow-400 w-5 h-5" />
              <input
                type="password"
                required
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                className="w-full bg-transparent text-white outline-none text-sm placeholder-gray-500"
                placeholder="••••••••"
              />
            </div>
          </div>

          {error && (
            <p className="text-red-400 text-sm text-center bg-red-900/30 py-2 rounded-md">
              {error}
            </p>
          )}

          <motion.button
            whileTap={{ scale: 0.95 }}
            type="submit"
            disabled={loading}
            className="w-full py-3 mt-4 rounded-xl bg-yellow-400 text-black font-bold hover:bg-yellow-300 transition shadow-[0_0_25px_rgba(255,215,0,0.4)] flex items-center justify-center"
          >
            {loading ? (
              <Loader2 className="animate-spin w-5 h-5" />
            ) : (
              "Create Account"
            )}
          </motion.button>
        </form>

        {/* LINKS */}
        <div className="text-center text-sm text-gray-400 mt-8">
          <p>
            Already have an account?{" "}
            <Link
              href="/auth/login"
              className="text-yellow-400 hover:text-yellow-300"
            >
              Sign In
            </Link>
          </p>
        </div>
      </motion.div>

      <AnimatedLights />
    </div>
  );
}

/* ===========================================================
   ✨ ANIMATED BACKGROUND LIGHTS
   =========================================================== */
function AnimatedLights() {
  const dots = Array.from({ length: 30 });
  return (
    <div className="absolute inset-0 overflow-hidden opacity-20 pointer-events-none">
      {dots.map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-[8px] h-[8px] rounded-full bg-yellow-400 blur-[2px]"
          initial={{
            x: Math.random() * 800 - 400,
            y: Math.random() * 600 - 300,
          }}
          animate={{
            y: [null, Math.random() * -80],
            opacity: [0.4, 0.8, 0.4],
          }}
          transition={{
            duration: 4 + Math.random() * 3,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />
      ))}
    </div>
  );
}
