"use client";

import { FormEvent, useState } from "react";
import { X, CheckCircle2, ArrowRight } from "lucide-react";

export default function QuoteModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [sent, setSent] = useState(false);
  function submit(e: FormEvent<HTMLFormElement>) { e.preventDefault(); setSent(true); }
  if (!open) return null;
  return <div className="modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
    <div className="modal-panel">
      <div className="flex items-start justify-between gap-4 mb-6">
        <div><span className="eyebrow">Let's get started</span><h2 className="text-3xl font-black tracking-tight mt-2">Get your solar quote.</h2><p className="text-sm text-neutral-500 mt-2">Tell us a little about your energy needs.</p></div>
        <button onClick={onClose} aria-label="Close" className="rounded-full bg-neutral-100 p-2"><X size={18}/></button>
      </div>
      {sent ? <div className="py-8 text-center"><CheckCircle2 className="mx-auto text-green-700" size={48}/><h3 className="text-2xl font-black mt-4">Request received</h3><p className="text-sm text-neutral-500 mt-2">Thanks for trying the MAMD﻿AT demo. This sample form does not send data.</p><button className="btn mt-6" onClick={onClose}>Back to website <ArrowRight size={14}/></button></div> :
      <form onSubmit={submit} className="space-y-4">
        <div><label className="block text-xs font-bold mb-2">Full name</label><input required className="field" placeholder="Your name"/></div>
        <div className="grid grid-cols-2 gap-3"><div><label className="block text-xs font-bold mb-2">Phone</label><input required className="field" type="tel" placeholder="+234"/></div><div><label className="block text-xs font-bold mb-2">Email</label><input required className="field" type="email" placeholder="you@email.com"/></div></div>
        <div><label className="block text-xs font-bold mb-2">Property type</label><select className="field"><option>Home / Residential</option><option>Business / Commercial</option><option>Industrial</option></select></div>
        <div><label className="block text-xs font-bold mb-2">What do you need?</label><textarea className="field min-h-24" placeholder="Tell us about your energy needs..."/></div>
        <button className="btn btn-lime w-full" type="submit">Request a consultation <ArrowRight size={15}/></button>
        <p className="text-[10px] text-neutral-400 text-center">Demo interaction · No information is transmitted or stored.</p>
      </form>}
    </div>
  </div>;
}
