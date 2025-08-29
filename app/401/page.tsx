"use client";

import Link from "next/link";
import { Lock } from "lucide-react";

export default function UnauthorizedPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-950 text-white px-6">
      <div className="text-center">
        <div className="flex justify-center mb-6">
          <div className="p-6 bg-red-600/20 rounded-full">
            <Lock className="w-16 h-16 text-red-500" />
          </div>
        </div>
        <h1 className="text-6xl font-extrabold text-red-500">401</h1>
        <h2 className="mt-2 text-2xl font-semibold">Unauthorized</h2>
        <p className="mt-4 text-gray-400">
          You don’t have permission to view this page. <br />
          Please log in to continue.    
        </p>

        <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="px-5 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition"
          >
            Go Home
          </Link>
          <Link
            href="/api/auth/signin"
            className="px-5 py-2 rounded-lg bg-red-600 hover:bg-red-700 transition"
          >
            Log In
          </Link>
        </div>
      </div>
    </div>
  );
}