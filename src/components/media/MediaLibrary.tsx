"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { videos } from "@/content/media";
import { ImageCard } from "../editorial/Card";
import { cn } from "@/lib/utils";

const categories = ["All", ...Array.from(new Set(videos.map((video) => video.category)))];

export function MediaLibrary() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => videos.filter((video) => {
    const matchesCategory = category === "All" || video.category === category;
    const text = `${video.title} ${video.synopsis}`.toLowerCase();
    return matchesCategory && text.includes(query.toLowerCase());
  }), [category, query]);
  return (
    <div>
      <div className="mt-12 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((item) => (
            <button key={item} onClick={() => setCategory(item)} className={cn("small-caps border px-4 py-2 text-[.58rem] transition-colors", category === item ? "border-gold bg-gold text-forest-deep" : "border-gold/30 bg-white text-forest hover:border-gold")}>{item}</button>
          ))}
        </div>
        <label className="flex min-w-72 items-center gap-3 border border-gold/30 bg-white px-4 py-3">
          <Search size={17} className="text-gold" />
          <span className="sr-only">Search videos</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the sacred archive" className="w-full bg-transparent text-sm outline-none" />
        </label>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((video) => (
          <ImageCard key={video.slug} href={`/media/${video.slug}`} image={video.image} kicker={`${video.category} • ${video.duration} • ${video.year}`} title={video.title} copy={video.synopsis} />
        ))}
      </div>
      {filtered.length === 0 ? <p className="mt-10 border border-gold/30 bg-white p-8 text-center text-muted">No broadcast matches your inquiry. The archive recommends hydrating and trying again.</p> : null}
    </div>
  );
}
