"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { CheckCircle, Lock, Zap, Shield, Star, Loader2 } from "lucide-react";
import { useState } from "react";
import axios from "axios";

/* ===========================================================
   🧠 BLACKOUT VAULTS — STRIPE PRICING PAGE
   =========================================================== */

export default function PricingPage() {
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);

  const PLANS = [
    {
      name: "Free Scan",
      price: "$0",
      desc: "Get your instant privacy risk report",
      icon: <Shield className="w-7 h-7 text-yellow-400" />,
      features: [
        "1 Free Privacy Scan",
        "Basic Leak Detection",
        "Limited Support",
      ],
      stripe: null,
      highlight: false,
    },
    {
      name: "Pro",
      price: "$9 / mo",
      desc: "Automated leak cleanups + monitoring",
      icon: <Zap className="w-7 h-7 text-yellow-400" />,
      features: [
        "Weekly Leak Scan",
        "Automated Cleanup Requests",
        "Priority Email Support",
        "AI Recommendations",
      ],
      stripe: "price_pro",
      highlight: false,
    },
    {
      name: "Elite",
      price: "$29 / mo",
      desc: "Full privacy automation + whatsapp delivery",
      icon: <Star className="w-7 h-7 text-yellow-400" />,
      features: [
        "Daily Monitoring Reports",
        "Advanced Data Removals",
        "Encrypted PDF Summaries",
        "WhatsApp Alerts",
        "VIP Support Team",
      ],
      stripe: "price_elite",
      highlight: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      desc: "For teams, executives & large organizations",
      icon: <Lock className="w-7 h-7 text-yellow-400" />,
      features: [
        "Custom Data Audits",
        "Dedicated Manager",
        "API Access & Integration",
        "White-Label Portal",
      ],
      stripe: "price_enterprise",
      highlight: false,
    },
  ];

  const handleSubscribe = async (plan: string, stripeId: string | null) => {
    if (!stripeId) return alert("Free plan requires no payment.");
    try {
      setLoadingPlan(plan);
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE}/create-checkout-session`,
        { priceId: stripeId },
        { headers: { "Content-Type": "application/json" } }
      );
      if (res.data.url) window.location.href = res.data.url;
    } catch (err) {
      console.error(err);
      alert("Error creating Stripe session.");
    } finally {
      setLoadingPlan(null);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-[#0a0a0a] to-[#1a1a1a] text-white relative overflow-hidden">
      {/* === BACKGROUND EFFECTS === */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,215,0,0.08),transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 pt-20 pb-32">
        <div className="text-center mb-20">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-extrabold text-yellow-400 tracking-wider mb-4"
          >
            Choose Your Privacy Protection Plan
          </motion.h1>
          <p className="text-gray-400 max-w-xl mx-auto">
            Whether you just want a free scan or complete automation, Blackout Vaults has you covered.
          </p>
        </div>

        {/* === PRICING GRID === */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{
                scale: 1.03,
                boxShadow: "0 0 35px rgba(255,215,0,0.25)",
              }}
              className={`relative p-8 rounded-3xl border ${
                plan.highlight
                  ? "border-yellow-400 shadow-[0_0_40px_rgba(255,215,0,0.3)] bg-gradient-to-br from-yellow-950/20 to-black"
                  : "border-yellow-500/20 bg-black/60"
              } backdrop-blur-xl transition-all duration-500`}
            >
              {/* GLOW RING */}
              {plan.highlight && (
                <motion.div
                  className="absolute inset-0 rounded-3xl border border-yellow-400/50 blur-md opacity-40"
                  animate={{ opacity: [0.3, 0.7, 0.3] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
              )}

              <div className="relative z-10 text-center">
                <div className="flex justify-center mb-3">{plan.icon}</div>
                <h2 className="text-xl font-bold text-yellow-400 mb-1">
                  {plan.name}
                </h2>
                <p className="text-gray-400 text-sm mb-4">{plan.desc}</p>

                <p className="text-4xl font-extrabold text-yellow-300 mb-6">
                  {plan.price}
                </p>

                <ul className="text-gray-300 text-sm space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center justify-center gap-2"
                    >
                      <CheckCircle className="w-4 h-4 text-yellow-400" /> {f}
                    </li>
                  ))}
                </ul>

                <motion.button
                  whileTap={{ scale: 0.95 }}
                  disabled={loadingPlan === plan.name}
                  onClick={() => handleSubscribe(plan.name, plan.stripe)}
                  className={`w-full py-3 rounded-xl font-bold transition-all ${
                    plan.highlight
                      ? "bg-yellow-400 text-black hover:bg-yellow-300 shadow-[0_0_25px_rgba(255,215,0,0.5)]"
                      : "bg-black border border-yellow-500/30 hover:bg-yellow-900/20 text-yellow-400"
                  }`}
                >
                  {loadingPlan === plan.name ? (
                    <Loader2 className="animate-spin w-5 h-5 mx-auto" />
                  ) : plan.stripe ? (
                    "Subscribe"
                  ) : (
                    "Get Free Scan"
                  )}
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* === FAQ / INFO SECTION === */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-32 max-w-4xl mx-auto text-center"
        >
          <h2 className="text-2xl font-semibold text-yellow-400 mb-6">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6 text-gray-400 text-sm leading-relaxed">
            <p>
              <b className="text-yellow-300">Can I cancel anytime?</b> — Yes, you can cancel your subscription from the dashboard instantly.
            </p>
            <p>
              <b className="text-yellow-300">Do you store my data?</b> — No. We analyze public breaches and delete temporary scan logs after report generation.
            </p>
            <p>
              <b className="text-yellow-300">Is Stripe payment secure?</b> — Absolutely. Stripe handles all transactions via SSL and tokenization.
            </p>
            <p>
              <b className="text-yellow-300">Can businesses use this?</b> — Yes! Our Enterprise tier offers bulk account management and API access.
            </p>
          </div>
        </motion.div>

        {/* === CTA BANNER === */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-28 p-10 text-center rounded-3xl bg-gradient-to-br from-yellow-900/20 to-black border border-yellow-500/30 shadow-[0_0_40px_rgba(255,215,0,0.2)]"
        >
          <h2 className="text-3xl font-bold text-yellow-400 mb-3">
            Take Control of Your Digital Footprint
          </h2>
          <p className="text-gray-400 mb-8">
            Start with a free scan today and see what the internet knows about you.
          </p>
          <Link
            href="/auth/register"
            className="inline-block bg-yellow-400 text-black font-bold px-8 py-3 rounded-xl hover:bg-yellow-300 transition shadow-[0_0_25px_rgba(255,215,0,0.4)]"
          >
            Start Now
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
