"use client";

import { useSession, signOut } from "next-auth/react";

export default function Header() {
  return (
    <header className="bg-white shadow px-6 py-4 flex items-center justify-between">
      <h1 className="text-xl font-semibold text-gray-800">Admin Dashboard</h1>
      <div className="flex items-center gap-4">
        <span className="text-gray-600">Hello, Admin</span>
      </div>
    </header>
  );
}