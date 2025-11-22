"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";

export default function EditNewsPage() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;

  const [form, setForm] = useState({ title: "", description: "", category: "", imageUrl: "" });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    const loadNews = async () => {
      try {
        const res = await fetch(`/api/news/${id}`);
        if (!res.ok) throw new Error("Failed to load");
        const data = await res.json();
        setForm({ 
            title: data.title, 
            description: data.description, 
            category: data.category, 
            imageUrl: data.imageUrl || "" 
        });
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    loadNews();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch(`/api/news/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    router.push("/admin");
    router.refresh();
  };

  if (loading) return <div className="p-10">Loading...</div>;

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-4">Edit News</h1>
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
        <button className="bg-blue-500 text-white px-4 py-2 rounded">Update News</button>
      </form>
    </div>
  );
}