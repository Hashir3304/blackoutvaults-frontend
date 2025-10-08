"use client";
import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.push("/dashboard");
    } catch (err: any) {
      setError("Invalid email or password");
    }
  };

  return (
    <section className="flex items-center justify-center min-h-screen bg-gradient-to-b from-black via-zinc-900 to-black">
      <form
        onSubmit={handleLogin}
        className="card w-full max-w-md p-10 text-center"
      >
        <img src="/logo.svg" alt="Blackout Vaults" className="w-16 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-yellow-400 mb-4">Welcome Back</h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full mb-3 p-3 rounded-md bg-zinc-800 border border-yellow-400/20 text-white focus:outline-none"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full mb-4 p-3 rounded-md bg-zinc-800 border border-yellow-400/20 text-white focus:outline-none"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && <p className="text-red-500 text-sm mb-3">{error}</p>}

        <button
          type="submit"
          className="bg-yellow-400 text-black w-full py-3 rounded-full font-semibold hover:scale-105 transition-transform"
        >
          Login
        </button>

        <p className="mt-4 text-sm text-gray-400">
          Don’t have an account?{" "}
          <a href="/auth/register" className="text-yellow-400 hover:underline">
            Register
          </a>
        </p>
      </form>
    </section>
  );
}
