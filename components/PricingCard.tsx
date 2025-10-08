"use client";

import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import axios from "axios";

interface PlanProps {
  name: string;
  price: string;
  desc: string;
  features: string[];
  stripeId?: string;
  highlight?: boolean;
}

export default function PricingCard({
  name,
  price,
  desc,
  features,
  stripeId,
  highlight,
}: PlanProps) {
  const handleCheckout = async () => {
    if (!stripeId) return alert("Free plan activated — no payment needed.");
    try {
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE}/create-checkout-session`,
        { priceId: stripeId }
      );
      window.location.href = res.data.url;
    } catch (err) {
      console.error(err);
      alert("Error creating checkout session.");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`relative p-8 rounded-3xl border ${
        highlight
          ? "border-yellow-400 shadow-[0_0_40px_rgba(255,215,0,0.3)] bg-gradient-to-br from-yellow-950/20 to-black"
          : "border-yellow-500/20 bg-black/60"
      } backdrop-blur-xl hover:scale-[1.03] transition-all duration-500`}
    >
      <div className="text-center">
        <h2 className="text-2xl font-bold text-yellow-400 mb-2">{name}</h2>
        <p className="text-gray-400 text-sm mb-4">{desc}</p>
        <p className="text-4xl font-extrabold text-yellow-300 mb-6">{price}</p>

        <ul className="text-gray-300 text-sm space-y-3 mb-8">
          {features.map((f, i) => (
            <li
              key={i}
              className="flex items-center justify-center gap-2 text-sm"
            >
              <CheckCircle className="w-4 h-4 text-yellow-400" /> {f}
            </li>
          ))}
        </ul>

        <button
          onClick={handleCheckout}
          className={`w-full py-3 rounded-xl font-bold transition-all ${
            highlight
              ? "bg-yellow-400 text-black hover:bg-yellow-300 shadow-[0_0_25px_rgba(255,215,0,0.5)]"
              : "bg-black border border-yellow-500/30 hover:bg-yellow-900/20 text-yellow-400"
          }`}
        >
          {stripeId ? "Subscribe" : "Get Free Scan"}
        </button>
      </div>
    </motion.div>
  );
}
