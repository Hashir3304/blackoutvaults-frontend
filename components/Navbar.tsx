"use client";

import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-black/90 backdrop-blur-md border-b border-yellow-400/20 nav-glow">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <Image
            src="/logo.svg"
            alt="Blackout Vaults"
            width={40}
            height={40}
            className="drop-shadow-[0_0_10px_rgba(255,215,0,0.5)]"
          />
          <span className="text-yellow-400 font-bold tracking-wider text-lg glow-text">
            BLACKOUT VAULTS
          </span>
        </div>

        {/* Nav Links */}
        <div className="flex items-center gap-6 text-gray-300">
          {["Home", "Dashboard", "Pricing", "Login"].map((item) => (
            <Link
              key={item}
              href={
                item === "Home"
                  ? "/"
                  : `/${item.toLowerCase().replace(" ", "-")}`
              }
              className="hover:text-yellow-400 font-medium transition-all"
            >
              {item}
            </Link>
          ))}
          <Link href="/auth/register">
            <button className="btn-primary text-sm">Get Started</button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
