"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SearchBar() {
  const [query, setQuery] = useState<string>("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!query.trim()) return;

    // Convert to uppercase
    const symbol = query.trim().toUpperCase();

    // Redirect to dynamic page
    router.push(`/trader/${symbol}`);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full flex gap-2 p-2">
      <input
        type="text"
        placeholder="Search symbol (AAPL, TSLA, BTCUSD...)"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full p-2 rounded-md bg-[#1e1e1e] text-white outline-none border border-gray-600"
      />
      <button
        type="submit"
        className="px-4 py-2 rounded-md bg-blue-500 text-black font-semibold"
      >
        Go
      </button>
    </form>
  );
}
