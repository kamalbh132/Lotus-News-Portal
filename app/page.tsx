"use client";
import { useEffect, useState } from "react";
import NewsCard from "@/components/NewsCard";
import { useSearchParams } from "next/navigation";

export default function Home() {
  const [userName, setUserName] = useState<string | null>(null);
  const [allNews, setAllNews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const searchParams = useSearchParams();
  const q = searchParams?.get("q")?.toLowerCase() || "";

  useEffect(() => {
    setLoading(true);
    fetch("/api/news", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          if (q) {
            setAllNews(
              data.filter(
                (n) =>
                  (n.title || "").toLowerCase().includes(q) ||
                  (n.description || "").toLowerCase().includes(q) ||
                  (n.category || "").toLowerCase().includes(q)
              )
            );
          } else {
            setAllNews(data);
          }
        }
      })
      .finally(() => setLoading(false));

    fetch("/api/auth/session", { cache: "no-store" })
      .then(res => res.json())
      .then(data => { if (data.user?.name) setUserName(data.user.name); })
      .catch(() => {});
  }, [q]);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">
        {userName ? `Welcome, ${userName.split(" ")[0]}!` : "Welcome to Lotus News!"}
      </h1>

      {loading ? (
        <p>Loading news...</p>
      ) : allNews.length === 0 ? (
        <p>No news found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {allNews.map(n => <NewsCard key={n.id} news={n} />)}
        </div>
      )}
    </div>
  );
}
