"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-black/95 text-gray-400 border-t border-yellow-500/10 footer-glow relative mt-20">
      <div className="max-w-6xl mx-auto py-10 px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Left Section */}
        <div>
          <h2 className="text-yellow-400 font-semibold text-xl glow-text">
            Blackout Vaults
          </h2>
          <p className="text-sm text-gray-500">
            Your Privacy. Professionally Handled.
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-wrap justify-center gap-6 text-sm">
          {["Home", "Dashboard", "Pricing", "Login", "Register"].map((link) => (
            <Link
              key={link}
              href={`/${link.toLowerCase()}`}
              className="hover:text-yellow-400 transition"
            >
              {link}
            </Link>
          ))}
        </div>
      </div>

      {/* Bottom line */}
      <motion.div
        initial={{ opacity: 0, width: "0%" }}
        whileInView={{ opacity: 1, width: "90%" }}
        transition={{ duration: 1 }}
        className="h-[1px] mx-auto bg-gradient-to-r from-transparent via-yellow-400 to-transparent"
      />

      <div className="text-center text-sm text-gray-600 py-6">
        © {new Date().getFullYear()}{" "}
        <span className="text-yellow-400">Blackout Vaults</span> — All Rights Reserved.
      </div>
    </footer>
  );
}
