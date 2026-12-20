"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Globe, Search, X } from "lucide-react";
import { navigation } from "@/config/navigation";
import { Logo } from "./Logo";
import { cn } from "@/lib/utils";

function MenuIcon({ light = true }: { light?: boolean }) {
  return (
    <span className="flex flex-col gap-1.5" aria-hidden="true">
      <span className={cn("h-0.5 w-7", light ? "bg-white" : "bg-forest")} />
      <span className={cn("h-0.5 w-7", light ? "bg-white" : "bg-forest")} />
      <span className={cn("h-0.5 w-7", light ? "bg-white" : "bg-forest")} />
    </span>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const home = pathname === "/";
  const overlay = home && !scrolled;

  useEffect(() => {
    if (!home) return;
    const update = () => setScrolled(window.scrollY > window.innerHeight * 0.72);
    const frame = window.requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
    };
  }, [home]);

  return (
    <>
    <header className={cn(
      "top-0 z-50 w-full",
      overlay ? "fixed bg-gradient-to-b from-forest-deep/95 via-forest-deep/35 to-transparent text-white" : "fixed border-b border-black/10 bg-white text-forest shadow-sm",
    )}>
      {/* Desktop institutional masthead */}
      <div className="hidden lg:block">
        <div className="flex h-20 items-center justify-between px-10 xl:px-16">
          <Logo inverse={overlay} />
          <div className={cn("flex items-center gap-7 text-sm font-semibold", overlay ? "text-white/90" : "text-forest")}>
            <Link href="/media" className="flex items-center gap-2 hover:text-gold">
              <span className="h-2 w-2 rounded-full bg-red-600" /> Sacred Melon TV
            </Link>
            <button className="flex items-center gap-2 hover:text-gold" type="button" aria-label="Language selector">
              <Globe size={16} /> English
            </button>
            <button type="button" aria-label="Search" className="p-2 hover:text-gold"><Search size={22} /></button>
          </div>
        </div>
        <nav className="flex h-11 items-stretch justify-center gap-1 px-8" aria-label="Primary navigation">
          {navigation.map((item) => (
            <div key={item.label} className="group relative flex">
              <Link
                href={item.href}
                className={cn(
                  "flex items-center gap-1 whitespace-nowrap px-3 text-sm font-semibold transition-colors hover:text-gold xl:px-4",
                  overlay ? "text-white/92" : "text-forest",
                  pathname === item.href && (overlay ? "text-gold-light" : "border-b-2 border-forest"),
                  item.label === "Newsroom" && (overlay ? "mx-2 my-1 border border-white/50 px-4 hover:border-gold-light" : "mx-2 my-1 border border-forest/45 px-4 hover:border-forest"),
                )}
              >
                {item.label}
                {item.children && item.label !== "Newsroom" ? <ChevronDown size={13} className="opacity-70" /> : null}
              </Link>
              {item.children ? (
                <div className={cn(
                  "invisible absolute left-0 top-full z-50 translate-y-2 border py-3 opacity-0 shadow-2xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100",
                  overlay ? "border-white/10 bg-forest-deep" : "border-black/10 bg-white",
                  item.children.length > 5 ? "grid w-[36rem] grid-cols-2" : "w-80",
                )}>
                  {item.children.map((child) => (
                    <Link key={child.href} href={child.href} className={cn("block px-6 py-3 text-sm font-semibold transition-colors", overlay ? "text-white/82 hover:bg-white/10 hover:text-gold-light" : "text-forest hover:bg-ivory hover:text-forest-deep")}>
                      {child.label}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
        </nav>
      </div>

      {/* Mobile masthead: menu, centered wordmark, search */}
      <div className={cn("relative flex h-16 items-center justify-between px-4 lg:hidden", overlay ? "bg-gradient-to-b from-black/35 to-transparent" : "bg-white")}>
        <button className="z-10 p-2" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation">
          {open ? <X size={28} className={overlay ? "text-white" : "text-forest"} /> : <MenuIcon light={overlay} />}
        </button>
        <div className="absolute inset-x-0 flex justify-center">
          <Logo inverse={overlay} compact />
        </div>
        <button type="button" aria-label="Search" className={cn("z-10 p-2", !overlay && "text-forest")}><Search size={24} /></button>
      </div>

      {open ? (
        <div className="fixed inset-0 z-40 overflow-y-auto bg-forest-deep pt-20 lg:hidden">
          <div className="px-6 pb-10">
            {navigation.map((item) => (
              <div key={item.label} className="border-b border-white/10 py-2">
                <div className="flex items-center justify-between">
                  <Link href={item.href} onClick={() => setOpen(false)} className="py-3 text-lg font-bold text-white">{item.label}</Link>
                  {item.children ? (
                    <button aria-label={`Expand ${item.label}`} onClick={() => setExpanded(expanded === item.label ? null : item.label)} className="p-3 text-white/80">
                      <ChevronDown className={cn("transition-transform", expanded === item.label && "rotate-180")} size={20} />
                    </button>
                  ) : null}
                </div>
                {item.children && expanded === item.label ? (
                  <div className="pb-3 pl-4">
                    {item.children.map((child) => (
                      <Link key={child.href} href={child.href} onClick={() => setOpen(false)} className="block py-2 text-base text-white/72">
                        {child.label}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
            <Link href="/membership/evaluation" onClick={() => setOpen(false)} className="small-caps mt-6 block bg-gold px-5 py-4 text-center text-forest-deep">
              Begin Your Ripeness Evaluation
            </Link>
          </div>
        </div>
      ) : null}
    </header>
    {!home ? <div aria-hidden="true" className="h-16 lg:h-[7.75rem]" /> : null}
    </>
  );
}
