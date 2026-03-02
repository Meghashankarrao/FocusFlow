"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Layout, ArrowRight, User, Lock, Mail } from "lucide-react";
import api from "@/lib/api";

export default function Register() {
  const [formData, setFormData] = useState({ username: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/auth/signup", formData);
      alert("Registration successful! Please login.");
      router.push("/login");
    } catch (err: any) {
      alert(err.response?.data || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="w-full max-w-md glass rounded-3xl p-8 border border-white/10 z-10 shadow-2xl">
        <div className="flex items-center gap-3 mb-8 justify-center">
          <div className="p-3 bg-blue-600 rounded-2xl">
            <Layout className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white">FocusFlow</h1>
        </div>

        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-white mb-2">Create Account</h2>
          <p className="text-gray-400">Join the elite planning club.</p>
        </div>

        <form onSubmit={handleRegister} className="space-y-5">
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <input 
              type="text" 
              placeholder="Username" 
              style={{ paddingLeft: '3.5rem' }}
              className="w-full bg-white/5 pr-4 py-4 rounded-xl border border-white/10 focus:border-blue-500 text-white transition-all"
              value={formData.username}
              onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              required
            />
          </div>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <input 
              type="email" 
              placeholder="Email Address" 
              style={{ paddingLeft: '3.5rem' }}
              className="w-full bg-white/5 pr-4 py-4 rounded-xl border border-white/10 focus:border-blue-500 text-white transition-all"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </div>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <input 
              type="password" 
              placeholder="Password" 
              style={{ paddingLeft: '3.5rem' }}
              className="w-full bg-white/5 pr-4 py-4 rounded-xl border border-white/10 focus:border-blue-500 text-white transition-all"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
            />
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-white text-black font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-gray-200 transition-all shadow-lg active:scale-[0.98] disabled:opacity-50"
          >
            {loading ? "Creating..." : "Sign Up"}
            <ArrowRight className="w-5 h-5" />
          </button>
        </form>

        <p className="text-center mt-8 text-gray-500">
          Already have an account?{" "}
          <Link href="/login" className="text-blue-500 font-bold hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
