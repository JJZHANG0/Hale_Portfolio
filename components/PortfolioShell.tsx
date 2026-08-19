"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { profile } from "@/data/portfolioData";

const nav = [{ href: "/", label: "Home" }, { href: "/f1", label: "F1" }, { href: "/nike", label: "Nike" }, { href: "/dimoo", label: "DIMOO" }];

export function PortfolioShell({ children, theme = "home" }: { children: React.ReactNode; theme?: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(height > 0 ? (window.scrollY / height) * 100 : 0);
      setScrolled(window.scrollY > 12);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [pathname]);
  return (
    <div className={`site theme-${theme}`}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="reading-progress" style={{ transform: `scaleX(${progress / 100})` }} />
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <Link className="brand" href="/" aria-label="Home"><span>{profile.name}</span><small>Creative Designer</small></Link>
        <nav className="desktop-nav" aria-label="Primary navigation">{nav.map((item) => <Link key={item.href} className={pathname === item.href ? "active" : ""} href={item.href}>{item.label}</Link>)}<Link href="/#about">About / Contact</Link></nav>
        <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}<span aria-hidden="true">{open ? "×" : "+"}</span></button>
      </header>
      <div className={`mobile-menu ${open ? "open" : ""}`} id="mobile-menu" aria-hidden={!open}><nav aria-label="Mobile navigation">{nav.map((item, index) => <Link onClick={() => setOpen(false)} key={item.href} href={item.href}><span>0{index + 1}</span>{item.label}</Link>)}<Link onClick={() => setOpen(false)} href="/#about"><span>05</span>About / Contact</Link></nav></div>
      <div id="main-content">{children}</div>
      <footer className="site-footer" id="contact">
        <div><p className="eyebrow">Let’s make something worth feeling.</p><h2>Available for internships<br />&amp; collaborations.</h2><a className="footer-email" href={`mailto:${profile.email}`}>{profile.email}</a></div>
        <div className="footer-meta"><p>{profile.city} / {profile.graduation}</p><p>{profile.school}</p><div><a href="#contact" aria-label="Behance link placeholder">Behance ↗</a><a href="#contact" aria-label="Instagram link placeholder">Instagram ↗</a><a href="#contact" aria-label="Xiaohongshu link placeholder">小红书 ↗</a></div></div>
      </footer>
    </div>
  );
}
