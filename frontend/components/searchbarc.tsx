"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CryptoSearchBar() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!query.trim()) return;

    const symbol = query.trim().toUpperCase();

    router.push(`/crypto/${symbol}`);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full flex gap-2 p-2">
      <input
        type="text"
        placeholder="Search crypto pair (BTCUSD, ETHUSDT…) "
        className="w-full p-2 rounded-md bg-[#1e1e1e] text-white outline-none"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button
        type="submit"
        className="px-4 py-2 bg-purple-500 text-black rounded-md"
      >
        Go
      </button>
    </form>
  );
}
