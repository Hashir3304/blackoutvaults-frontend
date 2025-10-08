import "./globals.css";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blackout Vaults — Your Privacy. Professionally Handled.",
  description:
    "AI-powered privacy protection and reputation cleanup platform. Automate your digital privacy with Blackout Vaults.",
  icons: {
    icon: "/blackout-vaults.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-black text-white">
        <header className="flex items-center justify-center py-6 shadow-gold">
          <Image
            src="/blackout-vaults.png"
            alt="Blackout Vaults Logo"
            width={150}
            height={150}
            className="drop-shadow-[0_0_25px_rgba(255,215,0,0.8)] animate-pulse"
            priority
          />
        </header>
        {children}
        <footer className="text-center text-sm py-6 text-gray-400">
          © 2025 <span className="text-gold">Blackout Vaults</span> — Your
          Privacy. Professionally Handled.
        </footer>
      </body>
    </html>
  );
}
