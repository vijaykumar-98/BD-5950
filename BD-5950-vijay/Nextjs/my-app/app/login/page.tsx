'use client';

import { useState } from 'react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-white to-cyan-100 px-4">
      <div className="w-full max-w-md backdrop-blur-lg bg-white/80 rounded-3xl shadow-xl border border-white p-8">
        <h1 className="text-3xl font-bold text-gray-900 text-center mb-2">
          Welcome Back 👋
        </h1>
        <p className="text-gray-600 text-center mb-8">
          Login to continue
        </p>

        <div className="space-y-5">
          <input
            type="email"
            placeholder="Email address"
            className="w-full p-4 rounded-xl border border-gray-300 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full p-4 rounded-xl border border-gray-300 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-xl font-semibold transition shadow-md">
            Login
          </button>
        </div>

        <p className="text-sm text-gray-600 text-center mt-6">
          Don’t have an account?{' '}
          <a href="/register" className="text-indigo-600 font-semibold hover:underline">
            Create one
          </a>
        </p>
      </div>
    </div>
  );
}
