"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (res.ok) {
        localStorage.setItem('adminToken', data.token);
        router.push('/admin/dashboard');
      } else {
        setError(data.message || 'Login failed');
      }
    } catch (err) {
      setError('An error occurred during login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FAF7F2] p-6">
      <div className="w-full max-w-md">

        <div className="text-center mb-10">
          <h1 className="text-xl tracking-[0.3em] uppercase font-medium text-[#1A1A1A] mb-2">Stract</h1>
          <p className="text-[#6B6B6B] text-sm">Admin Portal</p>
        </div>

        <div className="bg-white border border-[#E8E4DE] p-10">
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-600 text-sm text-center">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-[11px] tracking-[0.2em] uppercase text-[#6B6B6B] mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border-b border-[#E8E4DE] py-3 bg-transparent text-[#1A1A1A] focus:outline-none focus:border-[#C9A96E] transition-colors"
                required
              />
            </div>
            <div>
              <label className="block text-[11px] tracking-[0.2em] uppercase text-[#6B6B6B] mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border-b border-[#E8E4DE] py-3 bg-transparent text-[#1A1A1A] focus:outline-none focus:border-[#C9A96E] transition-colors"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#1A1A1A] text-[#FAF7F2] py-4 text-[13px] tracking-[0.15em] uppercase hover:bg-[#C9A96E] transition-colors duration-500 disabled:opacity-50 mt-4"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
