"use client";

export default function Footer() {
  return (
    <footer className="bg-white border-t py-3 text-center text-sm text-gray-500">
      © {new Date().getFullYear()} Admin Panel. All rights reserved.
    </footer>
  );
}
