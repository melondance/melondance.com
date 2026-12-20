"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { testimonials } from "@/content/testimonials";
import { cn } from "@/lib/utils";

export function TestimonialCarousel() {
  const [index, setIndex] = useState(0);
  const visible = [testimonials[index], testimonials[(index + 1) % testimonials.length], testimonials[(index + 2) % testimonials.length]];
  return (
    <div className="mt-12">
      <div className="grid gap-6 lg:grid-cols-3">
        {visible.map((item, position) => (
          <figure key={`${item.name}-${position}`} className={cn("border border-gold/25 bg-ivory p-7 transition-opacity", position === 2 && "hidden lg:block")}>
            <blockquote className="font-serif-display text-lg italic leading-8 text-forest-deep">“{item.quote}”</blockquote>
            <figcaption className="mt-6">
              <p className="font-bold text-forest">{item.name}</p>
              <p className="text-sm text-muted">{item.role} • {item.location}</p>
              <p className="small-caps mt-2 text-[.58rem] text-gold">{item.stage}</p>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="mt-7 flex items-center justify-center gap-4">
        <button aria-label="Previous testimonials" onClick={() => setIndex((index - 1 + testimonials.length) % testimonials.length)} className="border border-gold p-3 text-forest transition-colors hover:bg-gold"><ChevronLeft size={18} /></button>
        <div className="flex gap-2">
          {testimonials.map((item, dot) => <span key={item.name} className={cn("h-1.5 w-6 bg-gold/25", dot === index && "bg-gold")} />)}
        </div>
        <button aria-label="Next testimonials" onClick={() => setIndex((index + 1) % testimonials.length)} className="border border-gold p-3 text-forest transition-colors hover:bg-gold"><ChevronRight size={18} /></button>
      </div>
    </div>
  );
}
