"use client";

import { useState } from "react";
import { SacredMelonMark } from "../layout/Logo";

export function CertificateMaker() {
  const [name, setName] = useState("");
  const [variety, setVariety] = useState("Cantaloupe of Promising Permeability");
  return (
    <div className="grid gap-10 lg:grid-cols-[360px_1fr]">
      <div className="h-fit border border-gold/30 bg-white p-7">
        <p className="small-caps text-gold">Certificate studio</p>
        <label className="mt-5 block text-sm font-semibold text-forest-deep">Display name
          <input value={name} onChange={(e) => setName(e.target.value)} maxLength={42} placeholder="Enter a ceremonial name" className="mt-2 w-full border border-gold/30 bg-ivory px-4 py-3 outline-none focus:border-gold" />
        </label>
        <label className="mt-5 block text-sm font-semibold text-forest-deep">Ceremonial classification
          <select value={variety} onChange={(e) => setVariety(e.target.value)} className="mt-2 w-full border border-gold/30 bg-ivory px-4 py-3 outline-none focus:border-gold">
            <option>Cantaloupe of Promising Permeability</option>
            <option>Honeydew of Measured Tranquility</option>
            <option>Watermelon of Distributed Abundance</option>
            <option>Korean Melon of Emerging Balance</option>
            <option>Dormant Seed in Transition</option>
          </select>
        </label>
        <p className="mt-5 text-xs leading-5 text-muted">The certificate is generated locally and is not a credential, contract or evidence of spiritual status.</p>
      </div>
      <div className="relative overflow-hidden border-8 border-double border-gold bg-ivory p-10 text-center shadow-2xl">
        <div className="absolute inset-5 border border-gold/40" />
        <SacredMelonMark className="mx-auto h-20 w-20" />
        <p className="small-caps mt-5 text-gold">Church of the Sacred Melon</p>
        <h2 className="font-serif-display mt-4 text-4xl font-bold text-forest-deep">Certificate of Cultivation</h2>
        <p className="mt-8 text-lg text-muted">This document acknowledges that</p>
        <p className="font-serif-display mt-4 text-4xl font-bold text-forest">{name || "A Name Yet Ripening"}</p>
        <p className="mt-5 text-lg text-muted">has been ceremonially classified as</p>
        <p className="font-serif-display mt-3 text-3xl italic text-forest-deep">{variety}</p>
        <div className="mx-auto mt-10 grid max-w-lg grid-cols-2 gap-8 text-left text-sm text-muted">
          <div className="border-t border-charcoal pt-2">Harvest Warden</div>
          <div className="border-t border-charcoal pt-2">Office of Canonical Records</div>
        </div>
      </div>
    </div>
  );
}
