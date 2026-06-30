"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

export default function SearchBar({ mobile }: { mobile?: boolean }) {
  const [q, setQ] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (q.trim()) router.push(`/tours?q=${encodeURIComponent(q.trim())}`);
  };

  if (mobile) {
    return (
      <form onSubmit={handleSubmit} className="px-3 py-2">
        <div className="flex items-center gap-2 rounded-md border border-ash bg-canvas px-3 py-2">
          <Search size={16} className="text-muted" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search tours..."
            className="w-full bg-transparent text-sm text-primary outline-none placeholder:text-muted"
          />
        </div>
      </form>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="flex items-center gap-1.5 rounded-md border border-ash bg-canvas px-2.5 py-1.5">
        <Search size={15} className="text-muted" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search..."
          className="w-28 bg-transparent text-sm text-primary outline-none placeholder:text-muted"
        />
      </div>
    </form>
  );
}
