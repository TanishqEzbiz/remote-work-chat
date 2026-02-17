"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState(null);
const [name, setName] = useState("");
  const router = useRouter();

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPhoto(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSignup = async () => {
    if (!name || !email || !password || !confirmPassword) {
      alert("All fields are required");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    formData.append("password", password);
    if (photo) formData.append("photo", photo);

    const res = await fetch("/api/register", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();

    if (res.ok) {
      alert("Registration successful");
      router.push("/admin/login");
    } else {
      alert(data.message || "Signup failed");
    }
  };

return (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-neutral-950 to-black text-white px-4">

    <div className="w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl shadow-black/40 rounded-2xl p-8 transition-all duration-300">

      <h1 className="text-3xl font-semibold text-center mb-8 tracking-wide">
        Create Account
      </h1>

      {/* PHOTO UPLOAD */}
      <div className="flex flex-col items-center mb-6">
        <div className="w-28 h-28 rounded-full bg-gradient-to-br from-neutral-800 to-neutral-900 border border-neutral-700 flex items-center justify-center overflow-hidden mb-3 shadow-inner">
          {preview ? (
            <img
              src={preview}
              alt="preview"
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-gray-500 text-sm">Photo</span>
          )}
        </div>

        <label className="text-sm text-gray-400 hover:text-green-400 cursor-pointer transition">
          Upload Photo
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handlePhotoChange}
          />
        </label>
      </div>

      {/* INPUTS */}
      <div className="space-y-4">
<input
  type="text"
  placeholder="Full Name"
  className="w-full p-3 bg-black/40 border border-neutral-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
  value={name}
  onChange={(e) => setName(e.target.value)}
/>
        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 bg-black/40 border border-neutral-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 bg-black/40 border border-neutral-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <input
          type="password"
          placeholder="Confirm Password"
          className="w-full p-3 bg-black/40 border border-neutral-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

      </div>

      {/* BUTTON */}
      <button
        onClick={handleSignup}
        className="w-full mt-6 bg-green-500 hover:bg-green-400 text-black font-semibold p-3 rounded-lg transition duration-300 shadow-lg shadow-green-500/20 hover:shadow-green-400/40"
      >
        Sign Up
      </button>

      <p className="text-center mt-6 text-sm text-gray-400">
        Already have an account?{" "}
        <Link
          href="/admin/login"
          className="text-green-400 hover:text-green-300 transition"
        >
          Login
        </Link>
      </p>

    </div>
  </div>
);
}