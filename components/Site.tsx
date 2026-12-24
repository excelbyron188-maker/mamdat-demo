"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowRight, Sun, Zap, Leaf, Menu, X, House, PanelsTopLeft, BriefcaseBusiness, Users, MessageCircle, BatteryCharging, ShieldCheck, Star, Activity, ChevronDown, Play, Check, Gauge, CircleHelp } from "lucide-react";
import { brand, navigation } from "@/config/brand";
import QuoteModal from "./QuoteModal";

const heroImage = "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1800&q=90";
const projects = [
  { title: "A home, powered beautifully", type: "Residential · Abuja", size: "10 kW system", image: "https://images.unsplash.com/photo-1600595461247-7b5f1f6b4b5a?auto=format&fit=crop&w=900&q=85" },
  { title: "Energy for better business", type: "Commercial · Lagos", size: "45 kW system", image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=85" },
  { title: "A smarter kind of independence", type: "Residential · Kaduna", size: "7.5 kW system", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85" }
];
const solutionCards = [
  { icon: House, title: "Solar for your home", desc: "Quiet, dependable power designed around the way your family lives." },
  { icon: BriefcaseBusiness, title: "Solar for business", desc: "Protect your operations and reduce your dependence on the grid." },
  { icon: BatteryCharging, title: "Storage & backup", desc: "Keep essential power close, day and night, with intelligent storage." }
];

export default function Site() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [active, setActive] = useState("Home");
  const [dashboardOpen, setDashboardOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState(0);
  const navIcons = [House, Sun, BriefcaseBusiness, Users, MessageCircle];

  function goTo(label: string, href: string) {
    setActive(label);
    setMobileMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  }

  return <>
    <header className="absolute top-0 left-0 right-0 z-30">
      <div className="container flex items-center justify-between py-5">
        <a href="#home" className="flex items-center gap-2.5">
          <span className="grid place-items-center w-9 h-9 rounded-xl bg-[#17271F] text-[#D8E65C]"><Sun size={21}/></span>
          <span className="text-[13px] tracking-[.2em] font-black">{brand.name}</span>
        </a>
        <nav className="desktop-nav flex items-center gap-8 text-[11px] font-bold text-neutral-600">
          {navigation.slice(1,4).map(n => <a key={n.label} href={n.href} className="hover:text-black transition-colors">{n.label}</a>)}
        </nav>
        <button onClick={() => setQuoteOpen(true)} className="btn !py-3 !px-4 text-[10px]">Get a quote <ArrowUpRight size={13}/></button>
      </div>
    </header>

    <main>
      <section id="home" className="relative min-h-[850px] md:min-h-[800px] overflow-hidden bg-[#f8f8f4] pt-24">
        <div className="container relative">
          <motion.div initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8 }} className="relative z-10">
            <h1 className="display text-[clamp(4.4rem,15vw,12.8rem)] text-center whitespace-nowrap">{brand.name}</h1>
          </motion.div>
          <div className="relative mt-[-12px] md:mt-[-28px] h-[570px] md:h-[590px] rounded-[34px] overflow-hidden bg-[#cbd2c2]">
            <div className="absolute inset-0 image-cover" style={{ backgroundImage: `url(${heroImage})`, backgroundPosition: "center 52%" }}/>
            <div className="absolute inset-0 bg-gradient-to-t from-[#17271F]/70 via-transparent to-white/10"/>
            <div className="absolute left-5 right-5 top-5 md:left-8 md:top-8 md:right-auto md:w-[260px] bg-white/95 backdrop-blur rounded-2xl p-5 card-shadow">
              <div className="eyebrow">Clean energy, built to last</div>
              <p className="text-[12px] text-neutral-600 mt-2 leading-relaxed">Smart solar systems for homes and businesses.</p>
              <button onClick={() => goTo("Solutions", "#solutions")} className="btn mt-4 !py-3 !px-4 text-[10px]">Explore solar <ArrowRight size={13}/></button>
            </div>
            <div className="absolute top-[43%] right-4 md:right-[11%] bg-white/95 rounded-xl px-3 py-2 flex items-center gap-2 shadow-xl">
              <span className="grid place-items-center w-8 h-8 rounded-full bg-[#eaf0d1] text-[#334b2b]"><Sun size={17}/></span>
              <div><div className="font-black text-sm">7K+</div><div className="text-[9px] text-neutral-500">Systems installed</div></div>
            </div>
            <div className="absolute bottom-5 right-4 md:right-8 w-[172px] md:w-[205px] rounded-2xl bg-[#17271F] text-white p-4 shadow-2xl">
              <div className="flex items-center justify-between text-[9px] text-white/65"><span>LIVE PRODUCTION</span><Activity size={13}/></div>
              <div className="text-2xl font-black mt-2">24.8 <span className="text-xs">kW</span></div>
              <div className="text-[9px] text-[#D8E65C] mt-1">↑ 12% from yesterday</div>
              <div className="flex items-end gap-1 h-9 mt-3">{[25,38,30,48,42,65,55,80,68,94,72,100].map((v,i)=><span key={i} className="flex-1 rounded-t bg-[#D8E65C]" style={{height:`${v}%`,opacity:.45+v/200}}/>)}</div>
            </div>
            <div className="absolute bottom-5 left-4 md:left-8 bg-[#D8E65C] rounded-2xl p-4 w-[155px] md:w-[190px] shadow-xl">
              <div className="text-[9px] font-bold uppercase">Today's energy</div><div className="text-2xl font-black mt-1">142 <span className="text-xs">kWh</span></div><div className="text-[9px] mt-1">Clean energy generated</div>
            </div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 rounded-full bg-white/30 border border-white/70 w-14 h-14 hidden md:grid place-items-center"><span className="w-3 h-3 rounded-full bg-white"/></div>
          </div>
          <div className="relative z-10 mx-auto -mt-1 md:-mt-2 w-[90%] md:w-[65%] text-center text-white pointer-events-none">
            <h2 className="text-[clamp(1.55rem,5vw,3rem)] leading-[1.02] font-black tracking-tight">POWER TODAY.<br/>PROTECT TOMORROW.</h2>
            <button onClick={() => setQuoteOpen(true)} className="pointer-events-auto btn btn-lime mt-4 !px-7">Start saving <ArrowRight size={14}/></button>
          </div>
        </div>
        <div className="container grid md:grid-cols-2 gap-8 mt-16 md:mt-10 pb-14">
          <div className="rounded-[26px] bg-[#F6F1E5] p-7 md:p-9">
            <div className="flex gap-2 mb-5"><span className="w-8 h-8 rounded-full bg-[#17271F] text-white grid place-items-center"><Leaf size={15}/></span><span className="w-8 h-8 rounded-full bg-[#D8E65C] grid place-items-center"><Sun size={15}/></span></div>
            <p className="text-sm leading-relaxed text-neutral-600 max-w-sm">MAMD﻿AT delivers efficient solar solutions engineered for lasting performance, comfort and control.</p>
            <a href="#solutions" className="inline-block mt-6 text-[10px] font-black border-b border-[#17271F] pb-1">EXPLORE SOLUTIONS</a>
          </div>
          <div className="rounded-[26px] bg-white p-7 md:p-9 flex flex-col justify-between">
            <div><span className="eyebrow">Client reviews</span><div className="text-[#D4A900] tracking-[.2em] mt-3">★★★★★</div><p className="text-sm mt-3 leading-relaxed">“Professional service, clean installation and excellent results.”</p></div>
            <div className="flex justify-between items-end mt-6"><span className="text-[10px] text-neutral-500">James Carter — Homeowner</span><strong className="text-sm">4.9 / 5</strong></div>
          </div>
        </div>
      </section>

      <section id="solutions" className="section-pad bg-white">
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"><div><span className="eyebrow">Designed around you</span><h2 className="display text-5xl md:text-7xl mt-5 max-w-xl">ENERGY THAT<br/><span className="text-[#87936c]">WORKS FOR YOU.</span></h2></div><p className="text-sm text-neutral-500 leading-relaxed max-w-xs">A better energy experience starts with a system designed for your space, your needs and your future.</p></div>
          <div className="grid md:grid-cols-3 gap-4">{solutionCards.map((s,i)=><motion.div whileHover={{y:-6}} key={s.title} className="rounded-[24px] bg-[#F6F7F2] p-7 min-h-[245px] flex flex-col"><div className="w-11 h-11 rounded-full bg-[#D8E65C] grid place-items-center"><s.icon size={20}/></div><h3 className="text-xl font-black mt-8">{s.title}</h3><p className="text-sm text-neutral-500 leading-relaxed mt-2">{s.desc}</p><button onClick={()=>setQuoteOpen(true)} className="mt-auto pt-6 flex items-center gap-2 text-[10px] font-black">FIND YOUR SOLUTION <ArrowUpRight size={14}/></button></motion.div>)}</div>
        </div>
      </section>

      <section id="projects" className="section-pad bg-[#F6F1E5]">
        <div className="container">
          <div className="flex items-end justify-between gap-4 mb-9"><div><span className="eyebrow">A brighter footprint</span><h2 className="display text-5xl md:text-7xl mt-5">BUILT TO<br/>MAKE A DIFFERENCE.</h2></div><span className="hidden md:block text-xs text-neutral-500 max-w-[180px]">Real-world energy solutions. Thoughtfully installed.</span></div>
          <div className="grid md:grid-cols-3 gap-4">{projects.map((p,i)=><article key={p.title} className="group"><div className="relative h-[290px] rounded-[22px] overflow-hidden image-cover" style={{backgroundImage:`url(${p.image})`}}><div className="absolute inset-0 bg-black/5 group-hover:bg-black/20 transition-colors"/><span className="absolute top-4 right-4 rounded-full bg-white px-3 py-2 text-[9px] font-bold">{p.size}</span></div><div className="flex justify-between items-start mt-4 gap-3"><div><div className="text-[9px] tracking-widest uppercase text-neutral-500">{p.type}</div><h3 className="font-black text-lg mt-1">{p.title}</h3></div><ArrowUpRight size={18}/></div></article>)}</div>
        </div>
      </section>

      <section id="about" className="section-pad bg-[#17271F] text-white overflow-hidden">
        <div className="container grid md:grid-cols-2 gap-12 items-center">
          <div><span className="eyebrow !text-[#D8E65C]">A more thoughtful energy future</span><h2 className="display text-5xl md:text-7xl mt-6">POWER WITH<br/><span className="text-[#D8E65C]">PURPOSE.</span></h2><p className="text-white/65 text-sm leading-relaxed mt-7 max-w-md">We believe energy should give you more freedom, more confidence and more control. MAMD﻿AT brings together considered design and dependable solar technology to make that possible.</p><button onClick={()=>setQuoteOpen(true)} className="btn btn-lime mt-8">Meet your energy partner <ArrowUpRight size={14}/></button></div>
          <div className="relative"><div className="h-[390px] rounded-[28px] image-cover" style={{backgroundImage:`url(${heroImage})`}}/><div className="absolute -bottom-6 -left-5 bg-[#D8E65C] text-[#17271F] p-6 rounded-2xl max-w-[220px]"><div className="text-4xl font-black">25<span className="text-xl">+</span></div><div className="text-[10px] font-bold uppercase tracking-widest mt-1">Years of energy innovation</div></div></div>
        </div>
        <div className="container grid grid-cols-3 gap-4 border-t border-white/15 mt-24 pt-8"><div><div className="text-3xl md:text-5xl font-black">7K+</div><div className="text-[9px] text-white/50 uppercase tracking-widest mt-2">Systems installed*</div></div><div><div className="text-3xl md:text-5xl font-black">98%</div><div className="text-[9px] text-white/50 uppercase tracking-widest mt-2">Customer satisfaction*</div></div><div><div className="text-3xl md:text-5xl font-black">24/7</div><div className="text-[9px] text-white/50 uppercase tracking-widest mt-2">Energy confidence</div></div></div>
        <div className="container mt-5 text-[9px] text-white/35">*Illustrative demonstration figures.</div>
      </section>

      <section className="section-pad bg-white">
        <div className="container grid md:grid-cols-2 gap-12">
          <div><span className="eyebrow">Good questions, clear answers</span><h2 className="display text-5xl md:text-6xl mt-5">LET'S MAKE<br/>IT SIMPLE.</h2><p className="text-sm text-neutral-500 mt-5 max-w-sm">A few things people often ask before making the switch.</p></div>
          <div className="space-y-3">{[
            ["How do I know what size solar system I need?","We start by understanding your energy use, essential appliances and how you use power throughout the day. The right system is designed around those needs."],
            ["Can solar power my entire home or business?","Yes. A properly sized system can support a wide range of needs. We help you decide what should be powered and how much storage makes sense."],
            ["Will my system work when the sun goes down?","With battery storage, energy generated during the day can be stored and used at night or when grid power is unavailable."],
            ["How do I get started?","Request a consultation. Our team can learn about your property and recommend a suitable next step."]
          ].map(([q,a],i)=><div key={q} className="border-b border-neutral-200 py-4"><button onClick={()=>setFaqOpen(faqOpen===i?-1:i)} className="w-full flex items-center justify-between text-left gap-4"><span className="font-bold text-sm">{q}</span><ChevronDown className={`shrink-0 transition-transform ${faqOpen===i?"rotate-180":""}`} size={17}/></button>{faqOpen===i&&<p className="text-sm text-neutral-500 leading-relaxed mt-4 pr-8">{a}</p>}</div>)}</div>
        </div>
      </section>

      <section id="contact" className="bg-[#D8E65C] py-16 md:py-24">
        <div className="container flex flex-col md:flex-row md:items-end justify-between gap-8"><div><span className="eyebrow !text-[#35432c]">Your next chapter starts here</span><h2 className="display text-5xl md:text-7xl mt-5 text-[#17271F]">READY FOR<br/>A BRIGHTER DAY?</h2></div><button onClick={()=>setQuoteOpen(true)} className="btn !bg-[#17271F] !text-white">Get a personalised quote <ArrowRight size={15}/></button></div>
      </section>
    </main>

    <footer className="bg-[#111c16] text-white pt-12 pb-8">
      <div className="container"><div className="flex flex-col md:flex-row justify-between gap-8 pb-10 border-b border-white/15"><div><a href="#home" className="font-black tracking-[.2em] text-xl">{brand.name}</a><p className="text-xs text-white/50 mt-3 max-w-xs">{brand.tagline} Thoughtful solar energy for a changing world.</p></div><div className="flex gap-10 text-xs text-white/65"><div className="space-y-3"><div className="text-white font-bold">Explore</div><a className="block" href="#solutions">Solutions</a><a className="block" href="#projects">Projects</a><a className="block" href="#about">About</a></div><div className="space-y-3"><div className="text-white font-bold">Contact</div><p>{brand.email}</p><p>{brand.phone}</p><p>{brand.location}</p></div></div></div><div className="flex justify-between text-[9px] text-white/35 pt-6"><span>© 2025 MAMD﻿AT. Demo experience.</span><span>Built for a brighter future.</span></div></div>
    </footer>

    <nav className="mobile-nav" aria-label="Mobile navigation">
      {navigation.map((n,i)=>{const Icon=navIcons[i]; return <a key={n.label} href={n.href} onClick={(e)=>{e.preventDefault();goTo(n.label,n.href)}} className={active===n.label?"active":""}><Icon/><span>{n.label}</span></a>})}
    </nav>
    <QuoteModal open={quoteOpen} onClose={()=>setQuoteOpen(false)}/>
  </>;
}
