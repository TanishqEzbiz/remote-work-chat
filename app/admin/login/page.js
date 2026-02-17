"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = async () => {
    if (!email || !password) {
      alert("Email and password required");
      return;
    }

    const res = await fetch("/api/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (res.ok) {
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", data.email);
      router.push("/chat");
    } else {
      alert(data.message);
    }
  };

return (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-neutral-950 to-black text-white px-4">

    <div className="w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl shadow-black/40 rounded-2xl p-8 transition-all duration-300">

      <h1 className="text-3xl font-semibold text-center mb-8 tracking-wide">
        Login 
      </h1>

      <div className="space-y-4">

        {/* Email */}
        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 bg-black/40 border border-neutral-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 bg-black/40 border border-neutral-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

      </div>

      {/* Login Button */}
      <button
        onClick={handleLogin}
        className="w-full mt-6 bg-green-500 hover:bg-green-400 text-black font-semibold p-3 rounded-lg transition duration-300 shadow-lg shadow-green-500/20 hover:shadow-green-400/40"
      >
        Login
      </button>

      {/* Signup Link */}
      <p className="text-center mt-6 text-sm text-gray-400">
        Don’t have an account?{" "}
        <Link
          href="/admin/signup"
          className="text-green-400 hover:text-green-300 transition"
        >
          Sign Up
        </Link>
      </p>

    </div>
  </div>
);
}