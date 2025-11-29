"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(true); // replace with real auth state

  return (
    <nav className="w-full px-8 py-4 flex items-center justify-between wallet-body-font">
      
      {/* LEFT: PROFILE */}
      <div className="flex items-center gap-3 cursor-pointer hover:opacity-80">
        <span className="text-white text-sm tracking-wide">Profile</span>
      </div>

      {/* RIGHT: NAV OPTIONS */}
      <div className="flex items-center gap-8 text-sm">

        <Link href="/trader" className="hover:text-yellow-400 text-white transition">Trader</Link>
        <Link href="/audit" className="hover:text-yellow-400 text-white  transition">Audit</Link>
        <Link href="/crypto" className="hover:text-yellow-400 text-white  transition">Crypto</Link>
        <Link href="/shield" className="hover:text-yellow-400 text-white  transition">Shield</Link>

        {isLoggedIn ? (
          <button 
            onClick={() => setIsLoggedIn(false)} 
            className="px-4 py-1 text-white  hover:border-yellow-400 hover:text-yellow-400 transition"
          >
            Logout
          </button>
        ) : (
          <Link 
            href="/login" 
            className="px-4 py-1 rounded-full border border-white hover:border-yellow-400 hover:text-yellow-400 transition"
          >
            Sign In
          </Link>
        )}

      </div>
    </nav>
  );
}
