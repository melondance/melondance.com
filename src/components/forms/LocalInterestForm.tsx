"use client";

import { FormEvent, useState } from "react";

export function LocalInterestForm({ newsletter = false }: { newsletter?: boolean }) {
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState("Introductory cultivation");
  const [saved, setSaved] = useState(false);
  function submit(event: FormEvent) {
    event.preventDefault();
    const key = newsletter ? "sacredMelonNewsletter" : "sacredMelonInterest";
    localStorage.setItem(key, JSON.stringify({ email, interest, date: new Date().toISOString() }));
    setSaved(true);
  }
  if (saved) {
    return <div className="border border-gold/30 bg-ivory p-5 text-sm leading-7 text-forest-deep"><strong>Recorded locally.</strong> Your preference has been stored only in this browser. No message was transmitted.</div>;
  }
  return (
    <form onSubmit={submit} className="border border-gold/30 bg-white p-5">
      <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
        <label className="sr-only" htmlFor={newsletter ? "newsletter-email" : "interest-email"}>Email</label>
        <input id={newsletter ? "newsletter-email" : "interest-email"} type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" className="border border-gold/25 bg-ivory px-4 py-3 text-sm outline-none focus:border-gold" />
        <button className="small-caps bg-gold px-5 py-3 text-forest-deep">{newsletter ? "Subscribe" : "Register interest"}</button>
      </div>
      {!newsletter ? (
        <label className="mt-3 block text-xs font-semibold text-muted">Area of interest
          <select value={interest} onChange={(e) => setInterest(e.target.value)} className="mt-2 w-full border border-gold/25 bg-ivory px-4 py-3 text-sm outline-none focus:border-gold">
            <option>Introductory cultivation</option>
            <option>Guided Thumping observation</option>
            <option>Community Melon Garden volunteering</option>
            <option>Sacred Harvest ceremonies</option>
            <option>Institutional architecture appreciation</option>
          </select>
        </label>
      ) : null}
      <p className="mt-3 text-xs leading-5 text-muted">Submission is stored only in your browser and never transmitted. Unsubscribe by clearing browser storage.</p>
    </form>
  );
}
