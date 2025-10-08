"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    getCurrentUser().then((usr) => {
      if (!usr) router.push("/auth/login");
      else setUser(usr);
      setLoading(false);
    });
  }, [router]);

  if (loading) return <p className="text-center text-gold mt-20">Loading…</p>;
  if (!user) return null;

  return <>{children}</>;
}
