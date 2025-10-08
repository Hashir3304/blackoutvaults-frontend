import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blackout Vaults — Shield Your Data",
  description: "AI-powered privacy protection system that scans, removes, and encrypts your digital footprint.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-black text-white font-sans">{children}</body>
    </html>
  );
}

import VaultAIWidget from '../components/VaultAIWidget';


<body className='bg-black text-white'><VaultAIWidget /></body>

