"use client";

import { useMemo } from "react";
import { useSyncExternalStore } from "react";
import Link from "next/link";

type Stored = { score: number; max: number; title: string; date: string };

export function MembershipDashboard() {
  const raw = useSyncExternalStore(
    () => () => {},
    () => localStorage.getItem("sacredMelonEvaluation"),
    () => null,
  );
  const result = useMemo<Stored | null>(() => {
    if (!raw) return null;
    try { return JSON.parse(raw) as Stored; } catch { return null; }
  }, [raw]);
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="border border-gold/30 bg-white p-7 lg:col-span-2">
        <p className="small-caps text-gold">Personal progression</p>
        {result ? (
          <>
            <h2 className="font-serif-display mt-3 text-3xl font-bold text-forest-deep">{result.title}</h2>
            <p className="mt-3 text-muted">Evaluation completed {new Date(result.date).toLocaleDateString()} • {result.score}/{result.max} cultivation points</p>
            <div className="mt-6 h-3 bg-ivory"><div className="h-full bg-gold" style={{ width: `${(result.score / result.max) * 100}%` }} /></div>
            <p className="mt-4 leading-7 text-muted">Your dashboard is stored only in this browser. No information is transmitted or retained elsewhere.</p>
          </>
        ) : (
          <>
            <h2 className="font-serif-display mt-3 text-3xl font-bold text-forest-deep">No evaluation has ripened in this browser.</h2>
            <p className="mt-3 leading-7 text-muted">Take the voluntary questionnaire to populate your personal progression record.</p>
            <Link href="/membership/evaluation" className="small-caps mt-6 inline-block bg-gold px-5 py-3 text-forest-deep">Take evaluation</Link>
          </>
        )}
      </div>
      <div className="space-y-6">
        <div className="border border-gold/30 bg-forest p-6 text-ivory">
          <p className="small-caps text-gold-light">Recommended practice</p>
          <p className="font-serif-display mt-3 text-2xl font-bold">One glass of water. One honest sentence. One useful act.</p>
        </div>
        <div className="border border-gold/30 bg-white p-6">
          <p className="small-caps text-gold">Membership status</p>
          <p className="mt-3 text-sm leading-7 text-muted">Voluntary participant. No dues, renewal, cancellation penalty, hidden tier or escalating obligation.</p>
        </div>
      </div>
    </div>
  );
}
