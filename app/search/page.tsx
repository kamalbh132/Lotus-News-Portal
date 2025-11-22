"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const router = useRouter();

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch(`/api/news?search=${encodeURIComponent(query)}`);
    const data = await res.json();
    setResults(data);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Search News</h1>
      <form onSubmit={handleSearch} className="flex gap-2 mb-6">
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          className="border px-2 py-1 flex-1"
          placeholder="Search by title or description..."
        />
        <button className="bg-blue-500 text-white px-4 py-1 rounded">Search</button>
      </form>

      <div className="grid md:grid-cols-3 gap-4">
        {results.map(news => (
          <div key={news.id} className="border rounded p-3 shadow">
            {news.imageUrl && <img src={news.imageUrl} className="w-full h-40 object-cover rounded" />}
            <h2 className="font-semibold mt-2">{news.title}</h2>
            <p className="text-sm text-gray-600">{news.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
