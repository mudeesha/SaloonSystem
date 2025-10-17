"use client";
import { useState } from "react";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("CUSTOMER");

  const handleRegister = async (e) => {
    e.preventDefault();
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password, role }),
    });
    const data = await res.json();
    alert(data.message || data.error);
  };

  return (
    <form onSubmit={handleRegister} className="p-6 max-w-md mx-auto">
      <h1 className="text-2xl mb-4">Register</h1>
      <input type="text" placeholder="Name" value={name} onChange={(e)=>setName(e.target.value)} className="mb-2 w-full p-2 border"/>
      <input type="email" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} className="mb-2 w-full p-2 border"/>
      <input type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} className="mb-2 w-full p-2 border"/>
      <select value={role} onChange={(e)=>setRole(e.target.value)} className="mb-2 w-full p-2 border">
        <option value="CUSTOMER">Customer</option>
        <option value="STAFF">Staff</option>
        <option value="ADMIN">Admin</option>
      </select>
      <button type="submit" className="bg-green-500 text-white p-2 w-full">Register</button>
    </form>
  );
}
