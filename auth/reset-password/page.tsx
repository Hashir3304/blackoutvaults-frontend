"use client";

import { useState } from "react";
import { getAuth, sendPasswordResetEmail } from "firebase/auth";
import app from "@/lib/firebase";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ResetPasswordPage() {
  const auth = getAuth(app);
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);
    try {
      await sendPasswordResetEmail(auth, email);
      setMessage("✅ Password reset link sent! Check your inbox.");
      setEmail("");
    } catch (err: any) {
      console.error(err);
      setError("❌ Failed to send reset email. Please check your address.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white flex flex-col">
      <Navbar />

      <section className="flex-1 flex justify-center items-center">
        <div className="bg-gray-900 p-10 rounded-2xl shadow-gold w-full max-w-md text-center">
          <h1 className="text-3xl font-bold text-gold mb-6">Reset Password</h1>

          <form onSubmit={handleReset} className="space-y-5">
            <input
              type="email"
              placeholder="Enter your registered email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-black border border-gray-700 text-white focus:border-gold focus:ring-0"
              required
            />
            {message && <p className="text-green-400 text-sm">{message}</p>}
            {error && <p className="text-red-400 text-sm">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3 font-semibold rounded-lg ${
                loading
                  ? "bg-gray-700 text-gray-400"
                  : "bg-gold text-black hover:opacity-90"
              }`}
            >
              {loading ? "Sending..." : "Send Reset Link"}
            </button>
          </form>

          <p className="mt-6 text-gray-400 text-sm">
            Remembered your password?{" "}
            <Link href="/auth/login" className="text-gold hover:underline">
              Go back to Login
            </Link>
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
