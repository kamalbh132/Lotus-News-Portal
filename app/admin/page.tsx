"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

interface NewsItem {
  id: string;
  title: string;
  description: string;
  category: string;
  imageUrl?: string | null;
  authorId: string;
}

export default function AdminPage() {
  const { data: session, status } = useSession();
  const [news, setNews] = useState<NewsItem[]>([]);
  const [form, setForm] = useState({ title: "", description: "", category: "", imageUrl: "" });
  const [editingId, setEditingId] = useState<string | null>(null);
  const router = useRouter();

  const loadNews = async () => {
    const res = await fetch("/api/news", { cache: "no-store" });
    const data = await res.json();
    setNews(Array.isArray(data) ? data : []);
  };

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login");
    loadNews();
  }, [status, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!session?.user) return alert("Please login first");

    const authorId = (session.user as any).id;

    try {
      const method = editingId ? "PUT" : "POST";
      const url = editingId ? `/api/news/${editingId}` : "/api/news";
      const body = editingId ? form : { ...form, authorId };

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        const err = await res.json();
        alert(err.error || "Operation failed");
        return;
      }

      setForm({ title: "", description: "", category: "", imageUrl: "" });
      setEditingId(null);
      loadNews();
    } catch (err) {
      console.error("Admin error:", err);
      alert("Something went wrong");
    }
  };

  const handleEdit = (n: NewsItem) => {
    setEditingId(n.id);
    setForm({ 
        title: n.title, 
        description: n.description, 
        category: n.category, 
        imageUrl: n.imageUrl || "" 
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this news?")) return;
    const res = await fetch(`/api/news/${id}`, { method: "DELETE" });
    if (res.ok) {
        loadNews();
    } else {
        alert("Failed to delete");
    }
  };

  if (status === "loading") return <div className="p-6">Loading Admin Panel...</div>;

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>

      <form onSubmit={handleSubmit} className="border p-4 rounded mb-6 bg-gray-50">
        <h2 className="font-semibold mb-2">{editingId ? "Edit News" : "Create News"}</h2>

        <input 
            type="text" 
            placeholder="News Title" 
            className="w-full p-2 border mb-2 rounded" 
            value={form.title} 
            onChange={(e) => setForm({ ...form, title: e.target.value })} 
            required 
        />

        <textarea 
            placeholder="News Description" 
            className="w-full p-2 border mb-2 rounded" 
            rows={3}
            value={form.description} 
            onChange={(e) => setForm({ ...form, description: e.target.value })} 
            required 
        />

        <select 
            className="w-full p-2 border mb-2 rounded" 
            value={form.category} 
            onChange={(e) => setForm({ ...form, category: e.target.value })} 
            required
        >
          <option value="">Select Category</option>
          <option value="national">National</option>
          <option value="international">International</option>
          <option value="political">Political</option>
          <option value="sports">Sports</option>
        </select>

        <input 
            type="text" 
            placeholder="Image URL (optional)" 
            className="w-full p-2 border mb-2 rounded" 
            value={form.imageUrl} 
            onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} 
        />

        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
            {editingId ? "Update News" : "Create News"}
        </button>

        {editingId && (
          <button 
            type="button" 
            className="ml-2 bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600" 
            onClick={() => { 
                setEditingId(null); 
                setForm({ title: "", description: "", category: "", imageUrl: "" }); 
            }}
          >
            Cancel
          </button>
        )}
      </form>

      <h2 className="font-semibold mb-3 text-xl">All News Posts</h2>
      {news.length === 0 ? <p>No news found.</p> : (
        <div className="grid gap-4">
            {news.map((item) => (
            <div key={item.id} className="border p-4 rounded bg-white shadow-sm flex justify-between items-start">
                <div>
                    <h3 className="font-bold text-lg">{item.title}</h3>
                    <span className="text-xs font-bold uppercase bg-gray-200 px-2 py-1 rounded text-gray-700">{item.category}</span>
                    <p className="text-gray-600 text-sm mt-1 line-clamp-2">{item.description}</p>
                </div>
                <div className="flex flex-col gap-2 ml-4">
                    <button className="px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700" onClick={() => handleEdit(item)}>Edit</button>
                    <button className="px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700" onClick={() => handleDelete(item.id)}>Delete</button>
                </div>
            </div>
            ))}
        </div>
      )}
    </div>
  );
}