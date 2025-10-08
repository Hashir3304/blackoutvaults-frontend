"use client";

import { useState } from "react";
import {
  getAuth,
  createUserWithEmailAndPassword,
  updateProfile,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import app from "@/lib/firebase";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function RegisterPage() {
  const auth = getAuth(app);
  const googleProvider = new GoogleAuthProvider();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      if (name) {
        await updateProfile(userCredential.user, { displayName: name });
      }

      // ✅ Send verification email
      await userCredential.user.sendEmailVerification();
      alert("📩 Verification email sent! Please verify before logging in.");

      setTimeout(() => {
        window.location.href = "/auth/login";
      }, 3000);
    } catch (err: any) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleRegister = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      window.location.href = "/dashboard";
    } catch (err: any) {
      console.error(err);
      setError("Google registration failed.");
    }
  };

  return (
    <main className="min-h-screen bg-black text-white flex flex-col">
      <Navbar />
      <section className="flex-1 flex justify-center items-center">
        <div className="bg-gray-900 p-10 rounded-2xl shadow-gold w-full max-w-md text-center">
          <h1 className="text-3xl font-bold text-gold mb-6">Create Account</h1>

          <form onSubmit={handleRegister} className="space-y-5">
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-black border border-gray-700 text-white focus:border-gold focus:ring-0"
              required
            />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-black border border-gray-700 text-white focus:border-gold focus:ring-0"
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-black border border-gray-700 text-white focus:border-gold focus:ring-0"
              required
            />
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
              {loading ? "Creating account..." : "Register"}
            </button>
          </form>

          <button
            onClick={handleGoogleRegister}
            className="mt-4 w-full border border-gold text-gold py-3 rounded-lg hover:bg-gold hover:text-black transition"
          >
            Sign up with Google
          </button>

          <p className="mt-6 text-gray-400 text-sm">
            Already have an account?{" "}
            <Link href="/auth/login" className="text-gold hover:underline">
              Login
            </Link>
          </p>
        </div>
      </section>
      <Footer />
    </main>
  );
}
