"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import styles from "./index.module.css";

const folders = [
  { number: "01", title: "WORK", href: "/academy", color: "work" },
  { number: "02", title: "ARCHIVE", href: "/archive", color: "archive" },
  { number: "03", title: "ABOUT", href: "#about", color: "about" },
  { number: "04", title: "CONTACT", href: "#contact", color: "contact" },
] as const;

export default function Home() {
  const router = useRouter();
  const [opening, setOpening] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [returning, setReturning] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    const reset = () => { if (timer.current) clearTimeout(timer.current); setOpening(null); };
    window.addEventListener("pageshow", reset);
    window.addEventListener("popstate", reset);
    return () => { window.removeEventListener("pageshow", reset); window.removeEventListener("popstate", reset); if (timer.current) clearTimeout(timer.current); };
  }, []);
  function openFolder(event: MouseEvent<HTMLAnchorElement>, folder: typeof folders[number]) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    if (opening) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReturning(false);
    setHovered(null);
    setOpening(folder.color);
    timer.current = setTimeout(() => {
      if (folder.href.startsWith("#")) { window.location.hash = folder.href; setOpening(null); }
      else { router.push(folder.href); setOpening(null); }
    }, reduced ? 0 : 620);
  }
  function returnToIndex(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    window.location.hash = "index";
    setReturning(true);
  }
  return (
    <main id="index" className={styles.index} data-opening={opening || undefined} data-returning={returning || undefined}>
      <header className={styles.header}>
        <div className={styles.identity}><Link href="/">ARYA KAMAL</Link><span>SOFTWARE ENGINEERING /<br/>WEB / MOBILE / AUTOMATION</span></div>
        <span className={styles.edition}>PORTFOLIO INDEX<br/>2026 · VER. 01</span>
      </header>
      <div className={styles.folders}>
        {folders.map((folder, i) => {
          const Entry = folder.href.startsWith("#") ? "a" : Link;
          return (
          <Entry key={folder.title} href={folder.href} onClick={(event) => openFolder(event, folder)} data-active={opening === folder.color} data-hovered={hovered === folder.color} onPointerEnter={(event) => { if (event.pointerType !== "touch") setHovered(folder.color); }} onPointerLeave={() => setHovered(value => value === folder.color ? null : value)} className={`${styles.folder} ${styles[folder.color]}`}>
            <div className={styles.visual}>
            <svg className={styles.shape} viewBox="0 0 1600 220" preserveAspectRatio="none" aria-hidden="true">
              <path d={i % 2 === 0 ? "M0 90 H140 C205 90 190 0 260 0 H755 C825 0 810 90 880 90 H1600 V220 H0 Z" : "M0 90 H705 C775 90 760 0 830 0 H1330 C1400 0 1385 90 1455 90 H1600 V220 H0 Z"} fill="currentColor"/>
            </svg>
            <span className={styles.label}>{folder.number} {folder.title}</span>
            {i === 0 && <><span className={styles.star} aria-hidden="true">✳</span><span className={styles.paper} aria-hidden="true"><img src="/academy-assets/lumpat/Screenshot%202026-06-17%20at%2017.13.14.png" alt=""/><small>BUILD / TEST / SHIP</small></span></>}
            {i === 1 && <span className={styles.ticket} aria-hidden="true">↻ <small>OLD FILES<br/>KEEP EXPLORING</small></span>}
            {i === 2 && <span className={styles.note} aria-hidden="true">hello,<br/>world! <b>✷</b></span>}
            {i === 3 && <span className={styles.stamp} aria-hidden="true">✉ <small>SEND A NOTE</small></span>}
            </div>
            <svg className={styles.hit} viewBox="0 0 1600 220" preserveAspectRatio="none" aria-hidden="true">
              <path d={i % 2 === 0 ? "M0 90 H140 C205 90 190 0 260 0 H755 C825 0 810 90 880 90 H1600 V220 H0 Z" : "M0 90 H705 C775 90 760 0 830 0 H1330 C1400 0 1385 90 1455 90 H1600 V220 H0 Z"} fill="transparent"/>
            </svg>
          </Entry>
          );
        })}
        <div className={styles.location}>INDONESIA <span>—</span> AVAILABLE FOR COLLABORATION</div>
      </div>
      <section id="about" className={styles.detail}><a href="#index" onClick={returnToIndex} className={styles.back}>↑ INDEX</a><p>03 / ABOUT</p><h1>Muhammad Arya Kamal.</h1><p>Information Systems student at Telkom University. Building web and mobile applications, AI integrations and automation systems.</p><Link href="/academy">SELECTED WORK ↗</Link></section>
      <section id="contact" className={styles.detail}><a href="#index" onClick={returnToIndex} className={styles.back}>↑ INDEX</a><p>04 / CONTACT</p><h2>Let’s talk.</h2><a href="mailto:aryakaml24@gmail.com">EMAIL ↗</a><a href="https://github.com/aryakamwys">GITHUB ↗</a><a href="https://linkedin.com/in/muhammadaryakamal/">LINKEDIN ↗</a></section>
    </main>
  );
}
