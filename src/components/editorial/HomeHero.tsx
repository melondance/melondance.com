"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PlayCircle } from "lucide-react";
import { imagePath } from "../media/SmartImage";
import { BroadcastCard } from "./BroadcastCard";
import { cn } from "@/lib/utils";

type Slide = {
  title: string;
  image: string;
  href: string;
};

export function HomeHero({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const slide = slides[index];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 5600);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  return (
    <section className="relative isolate min-h-[92vh] overflow-hidden bg-forest-deep text-white lg:min-h-[690px]">
      {slides.map((item, i) => (
        <img
          key={item.image}
          src={imagePath(item.image)}
          alt="Cinematic institutional gathering"
          className={cn(
            "absolute inset-0 -z-20 h-full w-full scale-[1.11] object-cover object-center transition-opacity duration-1000",
            i === index ? "opacity-100" : "opacity-0",
          )}
        />
      ))}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(1,37,82,.9),rgba(1,37,82,.14)_23%,rgba(1,37,82,.02)_50%,rgba(1,37,82,.18)_78%,rgba(1,37,82,.92)),linear-gradient(0deg,rgba(0,0,0,.86),rgba(1,37,82,.12)_42%,rgba(1,37,82,.3))]" />

      <div className="absolute bottom-9 left-5 right-5 sm:left-10 lg:left-24 lg:right-auto lg:max-w-3xl">
        <h1 className="max-w-3xl text-3xl font-extrabold leading-tight tracking-[-.025em] text-white drop-shadow-lg sm:text-4xl lg:text-5xl">
          {slide.title}
        </h1>
        <Link href={slide.href} className="mt-6 inline-flex rounded-sm border border-gold bg-gold px-7 py-2.5 text-sm font-bold uppercase tracking-[.07em] text-forest-deep transition-colors hover:bg-gold-light">
          See More
        </Link>
        <div className="mt-7 flex items-center gap-2">
          <PlayCircle size={24} className="mr-3 text-white/90" strokeWidth={1.8} />
          {slides.map((item, i) => (
            <button
              key={item.title}
              type="button"
              aria-label={`Show ${item.title}`}
              onClick={() => setIndex(i)}
              className={cn("h-1.5 w-12 rounded-full bg-white/45 transition-colors sm:w-16", i === index && "bg-forest")}
            />
          ))}
        </div>
      </div>

      <BroadcastCard className="absolute right-10 top-36 hidden w-64 xl:block" />
    </section>
  );
}
