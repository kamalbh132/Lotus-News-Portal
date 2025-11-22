"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CreateNewsPage() {
  const [form, setForm] = useState({ title: "", description: "", category: "", imageUrl: "" });
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const sessionRes = await fetch("/api/auth/session");
    const session = await sessionRes.json();
    if (!session.user?.id) return alert("Login required");

    await fetch("/api/news", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, authorId: session.user.id }),
    });
    router.push("/admin");
  };

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-4">Create News</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          className="border px-2 py-1 w-full"
          placeholder="Title"
          value={form.title}
          onChange={e => setForm({ ...form, title: e.target.value })}
          required
        />
        <textarea
          className="border px-2 py-1 w-full"
          placeholder="Description"
          value={form.description}
          onChange={e => setForm({ ...form, description: e.target.value })}
          required
        />
        <select
          className="border px-2 py-1 w-full"
          value={form.category}
          onChange={e => setForm({ ...form, category: e.target.value })}
          required
        >
          <option value="">Select Category</option>
          <option value="national">National</option>
          <option value="international">International</option>
          <option value="sports">Sports</option>
          <option value="political">Political</option>
        </select>
        <input
          className="border px-2 py-1 w-full"
          placeholder="Image URL"
          value={form.imageUrl}
          onChange={e => setForm({ ...form, imageUrl: e.target.value })}
        />
        <button className="bg-green-500 text-white px-4 py-2 rounded">Create News</button>
      </form>
    </div>
  );
}
