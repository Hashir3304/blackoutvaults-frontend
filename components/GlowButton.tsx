"use client";
import Link from "next/link";

export default function GlowButton({ text, href, outline }: any) {
  return (
    <Link
      href={href}
      className={`${
        outline
          ? "border border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black"
          : "bg-yellow-400 text-black hover:opacity-90"
      } px-6 py-3 rounded-lg font-semibold shadow-[0_0_25px_rgba(255,215,0,0.5)] transition`}
    >
      {text}
    </Link>
  );
}
