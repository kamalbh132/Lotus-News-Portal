"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useSession, signOut } from "next-auth/react";

const categories = ["national", "political", "international", "sports"];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session } = useSession();

  const [sticky, setSticky] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const handleScroll = () => setSticky(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const firstName = session?.user?.name?.split(" ")[0] ?? null;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!search.trim()) {
      router.push("/");
      return;
    }
    router.push(`/?q=${encodeURIComponent(search.trim())}`);
    setSearch("");
  };

  return (
    <nav className={`w-full z-50 transition-all duration-300 ${sticky ? "fixed top-0 bg-white shadow-md" : "bg-white"}`}>
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap justify-between items-center">
        <div className="flex items-center space-x-6">
          <Link href="/" className="text-2xl font-bold text-red-600">LOTUS NEWS</Link>

          <Link href="/" className={`${pathname === "/" ? "text-red-600 font-semibold" : "text-gray-700"} hover:text-red-500 hidden md:block`}>Home</Link>

          {categories.map((cat) => (
            <Link
              key={cat}
              href={`/category/${cat.toLowerCase()}`}
              className={`capitalize transition hidden md:block ${pathname?.includes(cat.toLowerCase()) ? "text-red-600 font-semibold" : "text-gray-700"} hover:text-red-500`}
            >
              {cat}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
            <form onSubmit={handleSearch} className="hidden md:flex items-center">
            <input
                type="text"
                placeholder="Search news..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="border rounded-l px-3 py-1 focus:outline-none"
            />
            <button type="submit" className="bg-red-600 text-white px-3 py-1 rounded-r hover:bg-red-700">Search</button>
            </form>

            <div className="flex items-center space-x-4">
            <Link href="/weather" className="hover:text-blue-600 text-sm md:text-base">Weather</Link>

            {!session ? (
                <Link href="/login" className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 text-sm md:text-base">Login</Link>
            ) : (
                <div className="flex items-center space-x-3">
                <Link href="/admin" className="text-sm font-medium text-gray-700 hover:text-red-600">Admin</Link>
                <button onClick={() => signOut()} className="text-sm bg-gray-200 px-2 py-1 rounded hover:bg-gray-300">Logout</button>
                </div>
            )}
            </div>
        </div>
      </div>
    </nav>
  );
}