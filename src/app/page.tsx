"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import styles from "./index.module.css";

const folders = [
  { number: "01", title: "WORK", href: "/academy", color: "work" },
  { number: "02", title: "ARCHIVE", href: "/archive", color: "archive" },
  { number: "03", title: "ABOUT", href: "#about", color: "about" },
  { number: "04", title: "CONTACT", href: "#contact", color: "contact" },
] as const;

export default function Home() {
  const router = useRouter();
  const [intro, setIntro] = useState(false);
  const [sound, setSound] = useState(true);
  const [motion, setMotion] = useState(true);
  const audio = useRef<AudioContext | null>(null);
  useEffect(() => {
    const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    if (localStorage.getItem("portfolio-motion") === "off") { setMotion(false); return; }
    if (window.location.hash && window.location.hash !== "#index") return;
    if (sessionStorage.getItem("paper-intro-seen") && (navigation?.type !== "reload" || performance.timeOrigin.toString() === sessionStorage.getItem("paper-intro-document"))) return;
    sessionStorage.setItem("paper-intro-document", performance.timeOrigin.toString());
    const start = window.setTimeout(() => setIntro(true), 0);
    const end = window.setTimeout(() => { setIntro(false); sessionStorage.setItem("paper-intro-seen", "1"); }, 2350);
    return () => { clearTimeout(start); clearTimeout(end); };
  }, []);
  function skipIntro() { setIntro(false); sessionStorage.setItem("paper-intro-seen", "1"); }
  function playPaper() {
    if (!sound) return;
    try {
      const ctx = audio.current ?? (audio.current = new AudioContext());
      void ctx.resume().catch(() => {});
      const duration = .18;
      const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * duration), ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 2) * (.45 + .55 * Math.abs(Math.sin(i / 90)));
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      const filter = ctx.createBiquadFilter(); filter.type = "bandpass"; filter.frequency.value = 1900; filter.Q.value = .7;
      const gain = ctx.createGain(); gain.gain.value = .13;
      source.connect(filter).connect(gain).connect(ctx.destination); source.start();
    } catch { /* Audio is optional. */ }
  }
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
    if (opening || intro) return;
    playPaper();
    const reduced = !motion;
    setReturning(false);
    setHovered(null);
    setOpening(folder.color);
    timer.current = setTimeout(() => {
      if (folder.href.startsWith("#")) { window.location.hash = folder.href; setOpening(null); }
      else { router.push(folder.href); }
    }, reduced ? 0 : 620);
  }
  function returnToIndex(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    playPaper();
    window.location.hash = "index";
    setReturning(true);
  }
  return (
    <main id="index" className={styles.index} data-motion={motion ? "on" : "off"} data-intro={intro || undefined} data-opening={opening || undefined} data-returning={returning || undefined}>
      <header className={styles.header}>
        <div className={styles.identity}><Link href="/">ARYA KAMAL</Link><span>SOFTWARE ENGINEERING /<br/>WEB / MOBILE / AUTOMATION</span></div>
        <div className={styles.headerRight}><button type="button" className={styles.soundToggle} aria-pressed={sound} onClick={() => setSound(value => !value)}>SOUND {sound ? "ON" : "OFF"}</button><button type="button" className={styles.soundToggle} aria-pressed={motion} onClick={() => { const next = !motion; setMotion(next); localStorage.setItem("portfolio-motion", next ? "on" : "off"); if (!next) skipIntro(); }}>MOTION {motion ? "ON" : "OFF"}</button><span className={styles.edition}>PORTFOLIO INDEX<br/>2026 · VER. 01</span></div>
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
            <Image className={styles.asset} src={`/${folder.color}.webp`} alt="" width={300} height={240} priority />
            </div>
            
          </Entry>
          );
        })}
        <div className={styles.location}>INDONESIA <span>—</span> AVAILABLE FOR COLLABORATION</div>
      </div>
      <section id="about" className={styles.detail}><a href="#index" onClick={returnToIndex} className={styles.back}>↑ INDEX</a><p>03 / ABOUT</p><h1>Muhammad Arya Kamal.</h1><p>Information Systems student at Telkom University. Building web and mobile applications, AI integrations and automation systems.</p><Link href="/academy">SELECTED WORK ↗</Link></section>
      <section id="contact" className={styles.detail}><a href="#index" onClick={returnToIndex} className={styles.back}>↑ INDEX</a><p>04 / CONTACT</p><h2>Let’s talk.</h2><a href="mailto:aryakaml24@gmail.com">EMAIL ↗</a><a href="https://github.com/aryakamwys">GITHUB ↗</a><a href="https://linkedin.com/in/muhammadaryakamal/">LINKEDIN ↗</a></section>
      {intro && <div className={styles.splash}><div className={styles.splashPaper}><strong>ARYA<br/>KAMAL.</strong><small>PERSONAL FILES / 2026</small><svg viewBox="0 0 100 130" preserveAspectRatio="none" aria-hidden="true"><path d="M0 12L48 54L100 7M0 90L48 54L82 130M48 54L100 95M48 54L25 0M48 54L0 115" fill="none" stroke="#aaa497" strokeWidth=".7"/></svg></div><Image src="/ball.webp" className={styles.splashBall} alt="" width={150} height={150} priority /><button type="button" className={styles.skipIntro} onClick={skipIntro}>SKIP INTRO ↗</button></div>}
    </main>
  );
}
