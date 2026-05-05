"use client";

import { useEffect, useState } from "react";

const TARGET_URL = "https://jobtracker.id";
const REDIRECT_SECONDS = 5;

export default function RedirectPage() {
  const [countdown, setCountdown] = useState(REDIRECT_SECONDS);

  useEffect(() => {
    if (countdown <= 0) {
      window.location.href = TARGET_URL;
      return;
    }
    const timer = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="flex justify-center">
          <img
            src="/icon.svg"
            alt="JobTracker"
            width={80}
            height={80}
          />
        </div>

        <h1 className="text-3xl font-bold text-[#1A2A6C]">
          Kami Sudah Pindah!
        </h1>

        <p className="text-gray-600 text-lg">
          JobTracker sekarang ada di domain baru.
        </p>

        <a
          href={TARGET_URL}
          className="inline-block bg-[#3B82F6] hover:bg-[#2563EB] text-white font-semibold py-3 px-8 rounded-lg transition-colors text-lg"
        >
          Kunjungi jobtracker.id
        </a>

        <p className="text-sm text-gray-400">
          Redirect otomatis dalam {countdown} detik...
        </p>
      </div>
    </div>
  );
}