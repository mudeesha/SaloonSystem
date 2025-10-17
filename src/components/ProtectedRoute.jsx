"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function ProtectedRoute({ children, allowedRoles }) {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "loading") return;

    if (!session) router.push("/login");
    else if (!allowedRoles.includes(session.user.role)) router.push("/");
  }, [session, status, router]);

  if (status === "loading" || !session) return <p>Loading...</p>;

  return children;
}
