"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight, ArrowUpRight, Sun, Zap, Leaf, House, PanelsTopLeft,
  BriefcaseBusiness, Users, MessageCircle, Menu, X, Check, Star,
  BatteryCharging, ShieldCheck, ChevronDown, Play, Phone, Mail,
  MapPin, Instagram, Facebook, Linkedin, Sparkles
} from "lucide-react";
import { company } from "@/config/company";

const navItems = [
  { label: "Home", id: "home", icon: House },
  { label: "Solutions", id: "solutions", icon: Sun },
  { label: "Projects", id: "projects", icon: PanelsTopLeft },
  { label: "About", id: "about", icon: Users },
  { label: "Contact", id: "contact", icon: MessageCircle }
];

const solutions = [
  { number: "01", title: "Residential solar", text: "Quiet confidence at home, with dependable power designed around the way you live.", icon: House, tag: "FOR YOUR HOME" },
  { number: "02", title: "Business energy", text: "Reduce operating costs and keep your business moving with intelligent energy systems.", icon: BriefcaseBusiness, tag: "FOR BUSINESS" },
  { number: "03", title: "Storage & backup", text: "Store the energy you need and stay ready when the grid lets you down.", icon: BatteryCharging, tag: "STAY POWERED" }
];

const projects = [
  { title: "A brighter kind of home", type: "Residential · Abuja", size: "5.5 kW system", image: "https://images.unsplash.com/photo-1600591747115-9e5c3c2a6a83?auto=format&fit=crop&w=1200&q=85" },
  { title: "Powering possibility", type: "Commercial · Lagos", size: "18 kW system", image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85" },
  { title: "Energy, thoughtfully stored", type: "Residential · Kaduna", size: "10 kW + storage", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85" }
];

export default function HomePage() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [sent, setSent] = useState(false);
  const [active, setActive] = useState("home");
  const [faq, setFaq] = useState<number | null>(0);

  const goTo = (id: string) => {
    setActive(id);
    setMobileMenu(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#home" onClick={() => setActive("home")}>
          <span className="brand-mark"><Sun size={21} strokeWidth={2.3}/><span /></span>
          <span>{company.name}</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.slice(1, 4).map(item => <button key={item.id} onClick={() => goTo(item.id)}>{item.label}</button>)}
          <button onClick={() => goTo("contact")}>Pricing</button>
        </nav>
        <button className="top-cta" onClick={() => setQuoteOpen(true)}>Get a quote <ArrowUpRight size={15}/></button>
        <button className="menu-toggle" aria-label="Open menu" onClick={() => setMobileMenu(!mobileMenu)}>{mobileMenu ? <X/> : <Menu/>}</button>
      </header>

      <AnimatePresence>
        {mobileMenu && <motion.div className="mobile-drawer" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
          {navItems.map(item => <button key={item.id} onClick={() => goTo(item.id)}>{item.label}<ArrowUpRight size={16}/></button>)}
          <button className="drawer-quote" onClick={() => { setMobileMenu(false); setQuoteOpen(true); }}>Get a quote <ArrowRight size={16}/></button>
        </motion.div>}
      </AnimatePresence>

      <section className="hero" id="home">
        <div className="hero-word" aria-hidden="true">MAMD﻿AT</div>
        <div className="hero-image" />
        <div className="hero-shade" />
        <div className="hero-topline"><span>INDEPENDENT ENERGY. INTELLIGENTLY DESIGNED.</span><span className="live-pill"><i/> MADE FOR BETTER LIVING</span></div>
        <div className="hero-card intro-card">
          <span className="eyebrow">CLEAN ENERGY, BUILT TO LAST</span>
          <h2>Smarter solar systems for homes and businesses.</h2>
          <p>Designed around your energy needs. Built for the long run.</p>
          <button className="dark-pill" onClick={() => goTo("solutions")}>Explore solar <ArrowRight size={15}/></button>
        </div>
        <div className="system-pill"><span className="system-icon"><Zap size={17}/></span><span><b>7K+</b><small>Systems made possible</small></span></div>
        <div className="production-card">
          <div className="production-head"><span>LIVE PRODUCTION</span><span className="live-dot"/></div>
          <div className="production-value">24.8 <small>kW</small></div>
          <div className="bars"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div>
          <div className="production-foot">CLEAN ENERGY GENERATED</div>
        </div>
        <div className="hero-bottom">
          <div className="hero-caption"><span className="round-icon"><Leaf size={17}/></span><span className="round-icon sun-round"><Sun size={17}/></span><p>Thoughtful energy solutions, engineered for lasting performance.</p><button onClick={() => goTo("solutions")}>EXPLORE SOLUTIONS <ArrowUpRight size={13}/></button></div>
          <div className="hero-message"><h1>POWER TODAY,<br/>PROTECT TOMORROW</h1><button className="yellow-pill" onClick={() => setQuoteOpen(true)}>START SAVING <ArrowRight size={15}/></button></div>
          <div className="review-card"><span className="eyebrow">CLIENT REVIEWS</span><div className="stars">★★★★★</div><p>“Professional service, clean installation and excellent results.”</p><small>James Carter — Homeowner</small><b className="rating">4.9 / 5</b></div>
        </div>
        <div className="scroll-hint"><span/> SCROLL TO DISCOVER</div>
      </section>

      <section className="intro-section section-pad" id="about">
        <div className="section-kicker"><span>01 / OUR APPROACH</span><span>ENERGY WITH INTENTION</span></div>
        <div className="intro-grid">
          <h2>Good energy<br/><em>changes everything.</em></h2>
          <div className="intro-copy"><p>At MAMD﻿AT, we believe dependable energy should feel simple. We bring together considered design, quality technology and thoughtful service to make solar work beautifully for everyday life.</p><button className="text-link" onClick={() => goTo("contact")}>Get to know us <ArrowUpRight size={16}/></button></div>
        </div>
        <div className="stats-row">
          <div><b>7K<span>+</span></b><small>Systems installed*</small></div>
          <div><b>98<span>%</span></b><small>Customer satisfaction*</small></div>
          <div><b>24<span>/7</span></b><small>Energy peace of mind</small></div>
          <p>*Illustrative figures for this interactive demo.</p>
        </div>
      </section>

      <section className="solutions-section section-pad" id="solutions">
        <div className="section-kicker"><span>02 / WHAT WE DO</span><span>DESIGNED AROUND YOU</span></div>
        <div className="section-heading"><h2>Energy that works<br/><em>the way you do.</em></h2><p>From the first conversation to the final connection, we make your move to solar feel considered and clear.</p></div>
        <div className="solution-grid">
          {solutions.map((item) => <article className="solution-card" key={item.number}>
            <div className="solution-top"><span>{item.number}</span><item.icon size={23}/></div><span className="eyebrow">{item.tag}</span><h3>{item.title}</h3><p>{item.text}</p><button aria-label={`Ask about ${item.title}`} onClick={() => setQuoteOpen(true)}><ArrowUpRight/></button>
          </article>)}
        </div>
      </section>

      <section className="feature-band">
        <div className="feature-image"/>
        <div className="feature-content"><span className="eyebrow">A BETTER WAY TO POWER UP</span><h2>Make room for<br/><em>more possibility.</em></h2><p>Solar is more than a panel on a roof. It is a more thoughtful relationship with the energy you use every day.</p><ul><li><Check/> A system designed for your needs</li><li><Check/> Quality components and considered installation</li><li><Check/> Support that stays with you</li></ul><button className="dark-pill" onClick={() => setQuoteOpen(true)}>Plan your system <ArrowRight size={15}/></button></div>
      </section>

      <section className="projects-section section-pad" id="projects">
        <div className="section-kicker"><span>03 / SELECTED WORK</span><span>BUILT FOR REAL LIFE</span></div>
        <div className="section-heading"><h2>Good work.<br/><em>Lasting impact.</em></h2><p>A glimpse at the kind of places and possibilities a well-designed energy system can support.</p></div>
        <div className="project-grid">
          <article className="project-card project-large"><div className="project-photo photo-one"/><div className="project-info"><div><span>RESIDENTIAL · ABUJA</span><h3>A brighter kind of home</h3></div><b>5.5 kW <ArrowUpRight size={15}/></b></div></article>
          <article className="project-card"><div className="project-photo photo-two"/><div className="project-info"><div><span>COMMERCIAL · LAGOS</span><h3>Powering possibility</h3></div><b>18 kW <ArrowUpRight size={15}/></b></div></article>
          <article className="project-card"><div className="project-photo photo-three"/><div className="project-info"><div><span>RESIDENTIAL · KADUNA</span><h3>Energy, thoughtfully stored</h3></div><b>10 kW <ArrowUpRight size={15}/></b></div></article>
        </div>
        <p className="demo-note">Project names and specifications are illustrative demo content.</p>
      </section>

      <section className="testimonial-section">
        <div className="testimonial-mark">“</div><span className="eyebrow">A LITTLE WORD FROM OUR CLIENTS</span><h2>“The whole experience felt easy.<br/>The difference has been incredible.”</h2><div className="stars">★★★★★</div><p>AMINA O. <span>· HOMEOWNER</span></p>
      </section>

      <section className="faq-section section-pad">
        <div className="section-kicker"><span>04 / GOOD TO KNOW</span><span>YOUR QUESTIONS, ANSWERED</span></div>
        <div className="faq-grid"><h2>A few things<br/><em>you might wonder.</em></h2><div className="faqs">
          {[
            ["How do I know what size system I need?", "We start with your energy use, the appliances you rely on and your priorities. From there, we can recommend a system that makes sense for your space."],
            ["Can solar power my whole home or business?", "Yes, systems can be designed for essential loads or a much broader share of your energy needs. The right configuration depends on your usage and budget."],
            ["Do solar systems work when the grid is down?", "With appropriately sized battery storage and system design, your solar setup can provide backup power during grid interruptions."]
          ].map(([q,a],i) => <div className="faq-item" key={q}><button onClick={() => setFaq(faq === i ? null : i)}><span>{q}</span><ChevronDown className={faq === i ? "rotated" : ""}/></button><AnimatePresence>{faq === i && <motion.p initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}}>{a}</motion.p>}</AnimatePresence></div>)}
        </div></div>
      </section>

      <section className="contact-section section-pad" id="contact">
        <div className="contact-panel"><div><span className="eyebrow">LET'S MAKE THE SWITCH</span><h2>Your next chapter<br/><em>starts with energy.</em></h2><p>Tell us what you have in mind. We'll help you find a smarter way forward.</p><button className="yellow-pill" onClick={() => setQuoteOpen(true)}>GET A PERSONALISED QUOTE <ArrowRight size={15}/></button></div><div className="contact-orbit"><Sun size={84}/><span/><span/><span/></div></div>
      </section>

      <footer className="footer">
        <div className="footer-main"><a className="brand footer-brand" href="#home"><span className="brand-mark"><Sun size={21}/></span><span>{company.name}</span></a><p>Power today.<br/>Protect tomorrow.</p><div className="footer-links"><a href="#solutions">Solutions</a><a href="#projects">Projects</a><a href="#about">About</a><a href="#contact">Contact</a></div><div className="socials"><Instagram/><Facebook/><Linkedin/></div></div>
        <div className="footer-bottom"><span>© 2026 MAMD﻿AT. DEMO EXPERIENCE.</span><span>MADE FOR A BRIGHTER TOMORROW <Sun size={13}/></span></div>
      </footer>

      <nav className="bottom-nav" aria-label="Mobile navigation">
        {navItems.map(item => <button key={item.id} className={active === item.id ? "active" : ""} onClick={() => goTo(item.id)}><item.icon size={19}/><span>{item.label}</span></button>)}
      </nav>

      <AnimatePresence>
        {quoteOpen && <motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onMouseDown={(e) => { if(e.target === e.currentTarget) setQuoteOpen(false); }}>
          <motion.div className="quote-modal" initial={{y:24,opacity:0}} animate={{y:0,opacity:1}} exit={{y:24,opacity:0}}>
            <button className="modal-close" onClick={() => {setQuoteOpen(false);setSent(false);}} aria-label="Close"><X/></button>
            {!sent ? <><span className="eyebrow">LET'S TALK ENERGY</span><h2>Tell us a little<br/><em>about your plans.</em></h2><p>Share a few details and our team will be in touch.</p><form onSubmit={(e) => {e.preventDefault();setSent(true);}}>
              <label>Your name<input required placeholder="e.g. Alex Morgan"/></label>
              <label>Email address<input required type="email" placeholder="you@example.com"/></label>
              <label>I'm interested in<select defaultValue=""><option value="" disabled>Select a solution</option><option>Home solar</option><option>Business solar</option><option>Battery storage</option><option>Not sure yet</option></select></label>
              <label>Anything else? <textarea placeholder="Tell us about your energy needs..." rows={3}/></label>
              <button className="dark-pill submit-btn" type="submit">Send enquiry <ArrowRight size={15}/></button>
            </form><small className="form-disclaimer">Demo form only — no information is sent or stored.</small></> : <div className="success-state"><span><Check size={30}/></span><h2>Thank you.<br/><em>We've got it.</em></h2><p>Your demo enquiry has been recorded on screen. In a live deployment, this would connect to the company's inbox or CRM.</p><button className="dark-pill" onClick={() => {setQuoteOpen(false);setSent(false);}}>Back to MAMD﻿AT <ArrowRight size={15}/></button></div>}
          </motion.div>
        </motion.div>}
      </AnimatePresence>
      <a className="whatsapp-float" href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle size={21}/></a>
    </main>
  );
}
