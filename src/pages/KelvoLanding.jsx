import React, { useState, useRef, useEffect } from "react";
import {
  Menu,
  X,
  Plus,
  ArrowRight,
  ArrowUpRight,
  Phone,
  TrendingUp,
  Search,
  Megaphone,
  Rocket,
  MapPin,
  PenTool,
  Droplets,
  Users,
  Compass,
  PhoneCall,
  FileText,
  Hammer,
  Star,
  Wrench,
  Car,
  Scissors,
  UtensilsCrossed,
  Home as HomeIcon,
  Store,
} from "lucide-react";

/* ------------------------------------------------------------
   Social brand icons — drawn inline since lucide dropped the
   trademarked logo glyphs. Same call signature as a lucide icon.
   ------------------------------------------------------------ */
function FacebookIcon({ size = 14, color = "currentColor", ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} {...props}>
      <path d="M13.5 21v-7.9h2.6l.4-3.1h-3V8.1c0-.9.25-1.5 1.55-1.5H16.6V3.9c-.28-.04-1.23-.12-2.34-.12-2.32 0-3.9 1.4-3.9 4V10H7.8v3.1h2.56V21h3.14z" />
    </svg>
  );
}
function TwitterIcon({ size = 14, color = "currentColor", ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" {...props}>
      <line x1="4" y1="4" x2="20" y2="20" />
      <line x1="20" y1="4" x2="4" y2="20" />
    </svg>
  );
}
function LinkedinIcon({ size = 14, color = "currentColor", ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} {...props}>
      <path d="M6.94 5a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM3.25 8.75h3.4V21h-3.4V8.75zM9.5 8.75h3.26v1.68h.05c.45-.86 1.56-1.77 3.22-1.77 3.44 0 4.08 2.27 4.08 5.22V21h-3.4v-6.13c0-1.46-.03-3.34-2.03-3.34-2.04 0-2.35 1.6-2.35 3.24V21H9.5V8.75z" />
    </svg>
  );
}

/* ============================================================
   DESIGN TOKENS
   ============================================================ */
const INK = "#0D1220";
const INK_SOFT = "#141B2C";
const PAPER = "#FBFBF9";
const PAPER_DIM = "#F2F1EC";
const BRASS = "#B8863F";
const BRASS_LIGHT = "#D9AF6C";
const SIGNAL = "#2A46D8";
const MUTED = "#5B6472";
const LINE = "#E4E2DA";
const GAUGE_LOW = "#C1553D";
const GAUGE_MID = "#D9AF6C";
const GAUGE_HIGH = "#3FA672";

const WHITE_60 = "rgba(255,255,255,0.6)";
const WHITE_50 = "rgba(255,255,255,0.5)";
const WHITE_40 = "rgba(255,255,255,0.4)";
const WHITE_30 = "rgba(255,255,255,0.3)";
const WHITE_20 = "rgba(255,255,255,0.2)";
const WHITE_10 = "rgba(255,255,255,0.1)";
const WHITE_08 = "rgba(255,255,255,0.08)";
const WHITE_05 = "rgba(255,255,255,0.05)";

/* ---------------------------------------------------------- */
/* Fonts + global motion system                                */
/* ---------------------------------------------------------- */
function FontLoader() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;1,9..144,500;1,9..144,600&family=IBM+Plex+Mono:wght@500;600&display=swap');

      html { scroll-behavior: smooth; }
      * { -webkit-tap-highlight-color: transparent; }

      .m71-root { font-family: 'Inter', sans-serif; background: ${PAPER}; overflow-x: hidden; position: relative; }
      .m71-root h1, .m71-root h2, .m71-root h3, .m71-root h4 {
        font-family: 'Inter', sans-serif; letter-spacing: -0.02em;
      }
      .m71-serif { font-family: 'Fraunces', serif; font-style: italic; font-weight: 500; letter-spacing: -0.01em; }
      .m71-mono { font-family: 'IBM Plex Mono', monospace; letter-spacing: 0.02em; }

      /* Fine brushed-metal grain — ties the "instrument panel" motif
         together across every dark surface without adding weight. */
      .m71-grain { position: relative; }
      .m71-grain::before {
        content: ""; position: absolute; inset: 0; pointer-events: none; z-index: 1;
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E");
        opacity: 0.05; mix-blend-mode: overlay;
      }

      .m71-reveal {
        opacity: 0; transform: translateY(24px);
        transition: opacity 0.8s cubic-bezier(0.16,1,0.3,1), transform 0.8s cubic-bezier(0.16,1,0.3,1);
        transition-delay: var(--reveal-delay, 0ms);
      }
      .m71-reveal.m71-in { opacity: 1; transform: translateY(0); }

      .m71-card { transition: transform 0.35s cubic-bezier(0.16,1,0.3,1), box-shadow 0.35s ease, border-color 0.35s ease; }
      .m71-card:hover { transform: translateY(-4px); box-shadow: 0 24px 48px -20px rgba(13,18,32,0.18); border-color: ${BRASS}; }

      .m71-tilt { transition: transform 0.25s cubic-bezier(0.16,1,0.3,1); will-change: transform; }

      .m71-btn { transition: transform 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease, opacity 0.2s ease; }
      .m71-btn:hover { box-shadow: 0 14px 28px -12px rgba(184,134,63,0.45); }
      .m71-btn:active { transform: scale(0.97) !important; }
      .m71-btn:focus-visible, a:focus-visible, button:focus-visible, input:focus-visible, textarea:focus-visible, select:focus-visible {
        outline: 2px solid ${SIGNAL}; outline-offset: 3px;
      }

      .m71-ghost-btn:hover { background: ${WHITE_05}; }
      .m71-social-icon:hover { background: ${WHITE_10}; }

      .m71-navlink { position: relative; }
      .m71-navlink::after {
        content: ""; position: absolute; left: 0; bottom: -6px; height: 1px; width: 0%;
        background: ${BRASS}; transition: width 0.25s ease;
      }
      .m71-navlink:hover::after { width: 100%; }
      .m71-nav-shadow { box-shadow: 0 1px 0 ${LINE}, 0 12px 24px -18px rgba(13,18,32,0.15); }

      .m71-accordion { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 0.4s cubic-bezier(0.16,1,0.3,1); }
      .m71-accordion.m71-open { grid-template-rows: 1fr; }
      .m71-accordion > div { overflow: hidden; }
      .m71-plus { transition: transform 0.3s ease; }
      .m71-plus.m71-open { transform: rotate(45deg); }

      .m71-mobile-menu { overflow: hidden; transition: max-height 0.35s ease, opacity 0.3s ease; }

      .m71-marker { transition: left 1.4s cubic-bezier(0.16,1,0.3,1) var(--gauge-delay, 0ms); }
      .m71-fill { transition: width 1.4s cubic-bezier(0.16,1,0.3,1) var(--gauge-delay, 0ms); }

      .m71-tick-row span { transition: opacity 0.5s ease var(--tick-delay, 0ms), transform 0.5s ease var(--tick-delay, 0ms); }

      @keyframes m71-float {
        0%, 100% { transform: translate(0px, 0px) scale(1); }
        50% { transform: translate(24px, -18px) scale(1.05); }
      }
      .m71-float { animation: m71-float 10s ease-in-out infinite; }

      @keyframes m71-ticker {
        0% { transform: translateX(0); }
        100% { transform: translateX(-50%); }
      }
      .m71-ticker-track { animation: m71-ticker 32s linear infinite; }

      @media (prefers-reduced-motion: reduce) {
        .m71-reveal, .m71-card, .m71-btn, .m71-navlink::after, .m71-accordion, .m71-plus, .m71-mobile-menu, .m71-marker, .m71-fill, .m71-tilt, .m71-float, .m71-ticker-track {
          transition: none !important; animation: none !important;
        }
        .m71-reveal { opacity: 1; transform: none; }
        .m71-tilt { transform: none !important; }
      }
    `}</style>
  );
}

/* ---------------------------------------------------------- */
/* Scroll reveal wrapper                                       */
/* ---------------------------------------------------------- */
function Reveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} className={`m71-reveal ${inView ? "m71-in" : ""} ${className}`} style={{ "--reveal-delay": `${delay}ms` }}>
      {children}
    </div>
  );
}

/* ---------------------------------------------------------- */
/* 3D tilt — instrument-panel hover.                            */
/* ---------------------------------------------------------- */
function useTilt(maxTilt = 7) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let frame = null;

    function handleMove(e) {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.transform = `perspective(1000px) rotateY(${(px * maxTilt).toFixed(2)}deg) rotateX(${(-py * maxTilt).toFixed(2)}deg)`;
      });
    }
    function handleLeave() {
      if (frame) cancelAnimationFrame(frame);
      el.style.transform = `perspective(1000px) rotateY(0deg) rotateX(0deg)`;
    }

    el.addEventListener("mousemove", handleMove);
    el.addEventListener("mouseleave", handleLeave);
    return () => {
      el.removeEventListener("mousemove", handleMove);
      el.removeEventListener("mouseleave", handleLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [maxTilt]);
  return ref;
}

function TiltCard({ children, maxTilt = 7, className = "" }) {
  const ref = useTilt(maxTilt);
  return (
    <div className={`h-full ${className}`} style={{ perspective: "1000px" }}>
      <div ref={ref} className="m71-tilt h-full" style={{ transformStyle: "preserve-3d" }}>
        {children}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------- */
/* Magnetic button — the page's premium finishing touch.        */
/* Primary CTAs pull gently toward the cursor within a radius,   */
/* then spring back. Inert on touch / reduced-motion.            */
/* ---------------------------------------------------------- */
function Magnetic({ children, strength = 0.35, className = "", as = "button", ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isTouch = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
    if (prefersReduced || isTouch) return;

    let frame = null;
    function handleMove(e) {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * strength;
      const y = (e.clientY - rect.top - rect.height / 2) * strength;
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      });
    }
    function handleLeave() {
      if (frame) cancelAnimationFrame(frame);
      el.style.transform = "translate(0px, 0px)";
    }
    el.addEventListener("mousemove", handleMove);
    el.addEventListener("mouseleave", handleLeave);
    return () => {
      el.removeEventListener("mousemove", handleMove);
      el.removeEventListener("mouseleave", handleLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [strength]);

  const Tag = as;
  return (
    <Tag ref={ref} className={`m71-btn ${className}`} style={{ transition: "transform 0.15s ease-out, box-shadow 0.2s ease, background-color 0.2s ease" }} {...rest}>
      {children}
    </Tag>
  );
}

/* ---------------------------------------------------------- */
/* Scroll progress rail — thin brass line tracking read depth.   */
/* ---------------------------------------------------------- */
function ScrollRail() {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    function onScroll() {
      const h = document.documentElement;
      const scrolled = h.scrollTop;
      const height = h.scrollHeight - h.clientHeight;
      setPct(height > 0 ? (scrolled / height) * 100 : 0);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div className="fixed top-0 left-0 w-full z-[60] pointer-events-none" style={{ height: "2px", background: "transparent" }}>
      <div style={{ height: "100%", width: `${pct}%`, background: `linear-gradient(90deg, ${BRASS}, ${BRASS_LIGHT})`, transition: "width 0.1s linear" }} />
    </div>
  );
}

/* ---------------------------------------------------------- */
/* Count-up stat number                                         */
/* ---------------------------------------------------------- */
function StatNumber({ value }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        obs.disconnect();

        if (prefersReduced) {
          setDisplay(value);
          return;
        }

        const match = String(value).match(/^([\d.]+)(.*)$/);
        if (!match) {
          setDisplay(value);
          return;
        }
        const target = parseFloat(match[1]);
        const suffix = match[2] || "";
        const decimals = match[1].includes(".") ? match[1].split(".")[1].length : 0;
        const duration = 1200;
        let start = null;

        function step(ts) {
          if (start === null) start = ts;
          const progress = Math.min((ts - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplay(`${(target * eased).toFixed(decimals)}${suffix}`);
          if (progress < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [value]);

  return (
    <p ref={ref} className="text-2xl sm:text-3xl font-extrabold" style={{ color: INK }}>
      {display ?? "0"}
    </p>
  );
}

/* ---------------------------------------------------------- */
/* Signature element: the Signal Gauge                          */
/* ---------------------------------------------------------- */
function SignalGauge({ value = 78, lowLabel = "GUESSING", highLabel = "GROWING", readout, size = "default" }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const ticks = Array.from({ length: 21 });
  const trackHeight = size === "small" ? "6px" : "8px";

  return (
    <div ref={ref}>
      <div className="flex items-center justify-between mb-2">
        <span className="m71-mono font-semibold" style={{ color: GAUGE_LOW, fontSize: "10px" }}>{lowLabel}</span>
        {readout && <span className="m71-mono font-semibold" style={{ color: "#9CA3AF", fontSize: "10px" }}>{readout}</span>}
        <span className="m71-mono font-semibold" style={{ color: GAUGE_HIGH, fontSize: "10px" }}>{highLabel}</span>
      </div>
      <div className="relative w-full rounded-full overflow-hidden" style={{ height: trackHeight, background: WHITE_08 }}>
        <div
          className="m71-fill absolute inset-y-0 left-0 rounded-full"
          style={{
            width: inView ? `${value}%` : "0%",
            background: `linear-gradient(90deg, ${GAUGE_LOW}, ${GAUGE_MID} 55%, ${GAUGE_HIGH})`,
            "--gauge-delay": "150ms",
          }}
        />
        <div className="absolute inset-0 flex items-center justify-between" style={{ paddingLeft: "2px", paddingRight: "2px" }}>
          {ticks.map((_, i) => (
            <span key={i} style={{ width: "1px", height: "100%", background: "rgba(13,18,32,0.35)" }} />
          ))}
        </div>
      </div>
      <div
        className="m71-marker relative"
        style={{ left: inView ? `calc(${value}% - 6px)` : "-6px", "--gauge-delay": "150ms" }}
      >
        <div className="rounded-full border-2" style={{ width: "12px", height: "12px", marginTop: "-8px", borderColor: BRASS, background: INK }} />
      </div>
    </div>
  );
}

function TickRule({ align = "left", dark = false }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } }, { threshold: 0.5 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  const ticks = Array.from({ length: 14 });
  return (
    <div ref={ref} className={`m71-tick-row flex ${align === "center" ? "justify-center" : ""}`} style={{ gap: "5px" }}>
      {ticks.map((_, i) => (
        <span
          key={i}
          className="block rounded-full"
          style={{
            width: "3px",
            height: "3px",
            background: i === 4 ? BRASS : dark ? WHITE_20 : LINE,
            opacity: inView ? 1 : 0,
            transform: inView ? "none" : "translateY(4px)",
            "--tick-delay": `${i * 25}ms`,
          }}
        />
      ))}
    </div>
  );
}

function Eyebrow({ children, dark = false, align = "left" }) {
  return (
    <div className={`flex flex-col gap-3 mb-4 ${align === "center" ? "items-center" : ""}`}>
      <span className="m71-mono font-semibold" style={{ color: BRASS, fontSize: "11px" }}>{children}</span>
      <TickRule dark={dark} align={align} />
    </div>
  );
}

/* ---------------------------------------------------------- */
/* Nav                                                          */
/* ---------------------------------------------------------- */
const NAV_LINKS = ["How it works", "Services", "FAQ"];

function Logo({ dark }) {
  return (
    <div className="flex items-center gap-2 sm:gap-2.5 font-extrabold text-base sm:text-lg" style={{ color: dark ? "#fff" : INK }}>
      <span className="relative w-6 h-6 rounded-md flex items-center justify-center shrink-0" style={{ background: BRASS }}>
        <span className="w-2 h-2 rounded-full bg-white" />
      </span>
      <span>71Media<span style={{ color: BRASS }}>.online</span></span>
    </div>
  );
}

function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header
      className={`w-full sticky top-0 z-50 transition-shadow duration-300 ${scrolled ? "m71-nav-shadow" : ""}`}
      style={{ backgroundColor: "rgba(251,251,249,0.9)", backdropFilter: "blur(10px)" }}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 sm:px-6 py-3.5 sm:py-4">
        <Logo />
        <nav className="hidden md:flex items-center gap-9 text-sm font-medium" style={{ color: INK }}>
          {NAV_LINKS.map((l) => (
            <a key={l} href="#" className="m71-navlink">{l}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <Magnetic strength={0.25} className="hidden sm:flex items-center gap-2 text-white text-xs font-bold px-4 sm:px-5 py-2.5 sm:py-3 rounded-full" style={{ backgroundColor: INK }}>
            Book a free call <ArrowUpRight size={14} />
          </Magnetic>
          <button className="md:hidden shrink-0" style={{ color: INK }} onClick={() => setMenuOpen((v) => !v)} aria-label="Toggle menu">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      <div className="m71-mobile-menu md:hidden px-4 sm:px-6" style={{ maxHeight: menuOpen ? "260px" : "0px", opacity: menuOpen ? 1 : 0 }}>
        <div className="flex flex-col gap-4 pb-5 text-sm font-medium" style={{ color: INK }}>
          {NAV_LINKS.map((l) => <a key={l} href="#">{l}</a>)}
          <button className="m71-btn text-white text-xs font-bold px-5 py-3 rounded-full w-fit" style={{ backgroundColor: INK }}>
            Book a free call
          </button>
        </div>
      </div>
    </header>
  );
}

/* ---------------------------------------------------------- */
/* Hero — glow now drifts gently toward the cursor, reinforcing */
/* the "instrument responding to input" idea from the outset.   */
/* ---------------------------------------------------------- */
function Hero() {
  const glowRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const glow = glowRef.current;
    if (!section || !glow) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let frame = null;
    function handleMove(e) {
      const rect = section.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        glow.style.transform = `translate(${(x - rect.width * 0.75).toFixed(0)}px, ${(y - rect.height * 0.25).toFixed(0)}px)`;
      });
    }
    section.addEventListener("mousemove", handleMove);
    return () => {
      section.removeEventListener("mousemove", handleMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={sectionRef} style={{ backgroundColor: INK }} className="m71-grain px-5 sm:px-6 pt-12 sm:pt-16 pb-16 sm:pb-24 relative overflow-hidden">
      <div
        ref={glowRef}
        className="m71-float absolute top-0 right-0 rounded-full opacity-20 pointer-events-none"
        style={{ width: "520px", height: "520px", background: `radial-gradient(circle, ${BRASS} 0%, transparent 70%)`, transition: "transform 0.6s cubic-bezier(0.16,1,0.3,1)" }}
      />
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center relative">
        <Reveal>
          <span className="m71-mono inline-block font-semibold px-3 py-1.5 rounded-full mb-5 sm:mb-6" style={{ color: BRASS_LIGHT, border: `1px solid rgba(217,175,108,0.35)`, fontSize: "10px" }}>
            BUSINESS GROWTH · BRANDING · CONSULTING — USA
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-5 sm:mb-6" style={{ lineHeight: 1.08 }}>
            Stop guessing.<br />
            Start <span className="m71-serif" style={{ color: BRASS_LIGHT }}>measuring</span>.
          </h1>
          <p className="text-base sm:text-lg max-w-md mb-8 sm:mb-9 leading-relaxed" style={{ color: WHITE_60 }}>
            71Media.online gives owner-operated businesses a real growth instrument — not another agency retainer. One free call gets you a plan built on your numbers.
          </p>
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-10 sm:mb-12">
            <Magnetic className="text-sm font-bold px-6 sm:px-7 py-3.5 sm:py-4 rounded-full flex items-center gap-2" style={{ backgroundColor: BRASS, color: INK }}>
              Book a free call <ArrowRight size={16} />
            </Magnetic>
            <Magnetic strength={0.2} className="m71-ghost-btn flex items-center gap-2 text-white text-sm font-semibold px-6 sm:px-7 py-3.5 sm:py-4 rounded-full" style={{ border: `1px solid ${WHITE_20}` }}>
              <Phone size={15} /> (918) 904-0358
            </Magnetic>
          </div>
          <div className="flex flex-wrap items-center gap-4 sm:gap-8 m71-mono" style={{ fontSize: "10px", color: WHITE_40 }}>
            <span>40+ OWNERS COACHED</span>
            <span className="w-1 h-1 rounded-full hidden sm:block" style={{ background: WHITE_30 }} />
            <span>4.9 / 5 AVG RATING</span>
            <span className="w-1 h-1 rounded-full hidden sm:block" style={{ background: WHITE_30 }} />
            <span>NO CONTRACTS</span>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <TiltCard maxTilt={9}>
            <div className="rounded-2xl p-6 sm:p-7" style={{ backgroundColor: INK_SOFT, border: `1px solid ${WHITE_08}`, boxShadow: "0 40px 80px -30px rgba(0,0,0,0.5)" }}>
              <div style={{ transform: "translateZ(28px)" }}>
                <p className="m71-mono font-semibold mb-1" style={{ color: BRASS_LIGHT, fontSize: "11px" }}>YOUR GROWTH SIGNAL</p>
                <h3 className="text-white font-bold text-base sm:text-lg mb-5 sm:mb-6">Where is your business reading right now?</h3>
                <SignalGauge value={32} readout="LIVE READ" />
                <div className="grid grid-cols-3 gap-2 sm:gap-3 mt-7 sm:mt-8 mb-7 sm:mb-8">
                  {[["Calls / mo", "9"], ["Close rate", "18%"], ["Ad ROI", "1.1x"]].map(([label, val]) => (
                    <div key={label} className="rounded-xl p-2.5 sm:p-3" style={{ background: "rgba(255,255,255,0.04)" }}>
                      <p className="text-white text-lg sm:text-xl font-extrabold">{val}</p>
                      <p className="m71-mono mt-1" style={{ color: WHITE_40, fontSize: "8px" }}>{label.toUpperCase()}</p>
                    </div>
                  ))}
                </div>
                <form className="space-y-3">
                  <input
                    type="text"
                    placeholder="First name"
                    className="w-full rounded-lg px-4 py-3 text-sm text-white outline-none"
                    style={{ background: "rgba(255,255,255,0.06)", border: `1px solid ${WHITE_10}` }}
                  />
                  <input
                    type="text"
                    placeholder="Phone number"
                    className="w-full rounded-lg px-4 py-3 text-sm text-white outline-none"
                    style={{ background: "rgba(255,255,255,0.06)", border: `1px solid ${WHITE_10}` }}
                  />
                  <Magnetic as="span" strength={0.15} className="w-full text-sm font-bold py-3.5 rounded-lg flex items-center justify-center gap-2 cursor-pointer" style={{ backgroundColor: BRASS, color: INK }}>
                    Get my free growth audit <ArrowRight size={14} />
                  </Magnetic>
                </form>
              </div>
            </div>
          </TiltCard>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------- */
/* Industry ticker — a quiet, continuous strip naming the trades */
/* this instrument is actually calibrated for. Reads like a       */
/* dial-plate legend, not a logo wall (no client logos to show).  */
/* ---------------------------------------------------------- */
const INDUSTRIES = [
  [Wrench, "Home services"],
  [Car, "Auto & dealerships"],
  [Scissors, "Salons & spas"],
  [UtensilsCrossed, "Restaurants"],
  [HomeIcon, "Real estate"],
  [Store, "Retail & local shops"],
];

function IndustryTicker() {
  const items = [...INDUSTRIES, ...INDUSTRIES];
  return (
    <div style={{ backgroundColor: INK_SOFT, borderBottom: `1px solid ${WHITE_08}` }} className="overflow-hidden py-4">
      <div className="flex items-center gap-10 m71-ticker-track" style={{ width: "max-content" }}>
        {items.map(([Icon, label], i) => (
          <div key={i} className="flex items-center gap-2.5 shrink-0 px-2">
            <Icon size={14} color={BRASS_LIGHT} strokeWidth={1.8} />
            <span className="m71-mono" style={{ color: WHITE_40, fontSize: "10px" }}>{label.toUpperCase()}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------- */
/* Trust strip                                                  */
/* ---------------------------------------------------------- */
function TrustStrip() {
  const stats = [
    ["40+", "owner-operated businesses"],
    ["3.2x", "avg. lead volume increase"],
    ["21 DAYS", "average time to first plan"],
    ["0", "long-term contracts"],
  ];
  return (
    <section style={{ backgroundColor: PAPER_DIM, borderBottom: `1px solid ${LINE}` }} className="px-5 sm:px-6 py-8 sm:py-10">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
        {stats.map(([n, l], i) => (
          <Reveal key={l} delay={i * 60}>
            <StatNumber value={n} />
            <p className="m71-mono mt-1" style={{ color: MUTED, fontSize: "9px" }}>{l.toUpperCase()}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------- */
/* Problems                                                     */
/* ---------------------------------------------------------- */
const PROBLEMS = [
  { icon: Droplets, title: "Money leaking before it reaches you", body: "We trace every dollar from ad click to invoice and plug the leak. Your margin comes home." },
  { icon: Users, title: "Strangers picking the shop next door", body: "We rebuild your positioning so you're the obvious call, not the third quote." },
  { icon: Compass, title: "Tired of guessing what to do next", body: "You get a written plan with a number attached to every line. Busy becomes growth." },
];

function ProblemsSection() {
  return (
    <section style={{ backgroundColor: PAPER }} className="px-5 sm:px-6 py-16 sm:py-24">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <Eyebrow>WHY OWNERS CALL US</Eyebrow>
          <h2 className="text-3xl sm:text-4xl font-extrabold max-w-xl mb-10 sm:mb-14" style={{ color: INK }}>
            Most growth problems are <span className="m71-serif" style={{ color: BRASS }}>plan</span> problems.
          </h2>
        </Reveal>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6">
          {PROBLEMS.map((p, i) => (
            <Reveal key={p.title} delay={i * 90}>
              <TiltCard>
                <div className="m71-card h-full rounded-2xl p-6 sm:p-7 bg-white" style={{ border: `1px solid ${LINE}` }}>
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-5 sm:mb-6" style={{ background: PAPER_DIM }}>
                    <p.icon size={20} color={BRASS} strokeWidth={1.8} />
                  </div>
                  <h4 className="font-bold text-lg mb-2" style={{ color: INK }}>{p.title}</h4>
                  <p className="text-sm leading-relaxed" style={{ color: MUTED }}>{p.body}</p>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------- */
/* Proof — gauges reused as evidence, not decoration            */
/* ---------------------------------------------------------- */
const GAUGES = [
  { label: "Inbound calls", before: "9/mo", after: "31/mo", value: 82 },
  { label: "Close rate", before: "18%", after: "44%", value: 74 },
  { label: "Cost per lead", before: "$61", after: "$19", value: 88 },
];

function GaugeStatsSection() {
  return (
    <section style={{ backgroundColor: INK }} className="m71-grain px-5 sm:px-6 py-16 sm:py-24">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <Eyebrow dark>MEASURED, NOT ESTIMATED</Eyebrow>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white max-w-xl mb-10 sm:mb-14">
            Averages across the last 12 months of client engagements.
          </h2>
        </Reveal>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6">
          {GAUGES.map((g, i) => (
            <Reveal key={g.label} delay={i * 100}>
              <TiltCard>
                <div className="m71-card h-full rounded-2xl p-6 sm:p-7" style={{ background: INK_SOFT, border: `1px solid ${WHITE_08}` }}>
                  <p className="m71-mono mb-1" style={{ color: WHITE_40, fontSize: "10px" }}>{g.label.toUpperCase()}</p>
                  <div className="flex items-baseline gap-2.5 sm:gap-3 mb-5 sm:mb-6">
                    <span className="text-lg sm:text-xl" style={{ color: WHITE_30, textDecoration: "line-through" }}>{g.before}</span>
                    <ArrowRight size={16} color={BRASS_LIGHT} />
                    <span className="text-white text-2xl sm:text-3xl font-extrabold">{g.after}</span>
                  </div>
                  <SignalGauge value={g.value} size="small" />
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------- */
/* Process                                                       */
/* ---------------------------------------------------------- */
const STEPS = [
  { n: "01", icon: PhoneCall, title: "The call", body: "Twenty minutes on your business. Free, and useful even if you never hire us." },
  { n: "02", icon: FileText, title: "The plan", body: "A written plan in plain English — what to fix, what it costs, what it returns." },
  { n: "03", icon: Hammer, title: "The build", body: "We build it and hand over the keys. It keeps working after we leave." },
];

function ProcessSection() {
  return (
    <section style={{ backgroundColor: PAPER }} className="px-5 sm:px-6 py-16 sm:py-24">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <Eyebrow>THE SEQUENCE</Eyebrow>
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-10 sm:mb-14" style={{ color: INK }}>How it works</h2>
        </Reveal>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-7 sm:gap-8 relative">
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 100}>
              <div className="relative px-2 py-2 h-full" style={{ borderTop: `2px solid ${i === 0 ? BRASS : LINE}`, paddingTop: "24px" }}>
                <div className="flex items-center gap-3 mb-5 sm:mb-6">
                  <span className="m71-mono text-xs font-bold" style={{ color: BRASS }}>{s.n}</span>
                  <div className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: INK }}>
                    <s.icon size={16} color={BRASS_LIGHT} strokeWidth={1.8} />
                  </div>
                </div>
                <h4 className="font-bold text-lg mb-2" style={{ color: INK }}>{s.title}</h4>
                <p className="text-sm leading-relaxed max-w-xs" style={{ color: MUTED }}>{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------- */
/* Services                                                      */
/* ---------------------------------------------------------- */
const SERVICES = [
  { icon: TrendingUp, title: "Business Strategy", body: "Pricing, positioning, and a growth plan built on your numbers." },
  { icon: Search, title: "Growth Marketing & AI Search", body: "Show up on Google, Maps, and in AI answers when customers ask who to hire." },
  { icon: Megaphone, title: "Social Ads & Lead Funnels", body: "Ads that pay for themselves and funnels that turn clicks into booked calls." },
  { icon: Rocket, title: "Startup & Store Launch", body: "From idea to first sale — setup, store, product, and you trained to run it." },
  { icon: MapPin, title: "Google Business Profile", body: "Claimed, completed, and optimized so local search actually sends you customers." },
  { icon: PenTool, title: "Web, Graphic Design & Branding", body: "A site and identity that convert, designed and owned outright." },
];

function ServicesSection() {
  return (
    <section style={{ backgroundColor: PAPER_DIM }} className="px-5 sm:px-6 py-16 sm:py-24">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <Eyebrow>WHAT WE DO</Eyebrow>
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-10 sm:mb-14 max-w-lg" style={{ color: INK }}>
            Six instruments. Run one, or run the full panel.
          </h2>
        </Reveal>
        <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={(i % 2) * 80 + Math.floor(i / 2) * 60}>
              <TiltCard maxTilt={5}>
                <div className="m71-card group flex gap-4 sm:gap-5 p-5 sm:p-6 rounded-2xl bg-white h-full" style={{ border: `1px solid ${LINE}`, borderLeft: `3px solid ${BRASS}` }}>
                  <div className="w-10 h-10 shrink-0 rounded-lg flex items-center justify-center" style={{ background: PAPER_DIM }}>
                    <s.icon size={18} color={BRASS} strokeWidth={1.8} />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1.5" style={{ color: INK }}>{s.title}</h4>
                    <p className="text-sm leading-relaxed" style={{ color: MUTED }}>{s.body}</p>
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------- */
/* Testimonials — initials avatar with a brass instrument ring   */
/* replaces plain stacked text, giving each quote a face.        */
/* ---------------------------------------------------------- */
const TESTIMONIALS = [
  { quote: "We went from hoping the phone would ring to knowing exactly what Tuesday's ad spend would return.", name: "R. Alvarez", role: "Owner, residential HVAC" },
  { quote: "First consultant who ever showed me the number before asking for the check.", name: "D. Whitfield", role: "Owner, auto detailing" },
  { quote: "The plan took nine days. The results took nine weeks. Both felt fast.", name: "M. Okafor", role: "Owner, salon & spa" },
];

function initials(name) {
  return name.split(" ").map((p) => p.replace(".", "")[0]).join("").slice(0, 2).toUpperCase();
}

function TestimonialsSection() {
  return (
    <section style={{ backgroundColor: PAPER }} className="px-5 sm:px-6 py-16 sm:py-24">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <Eyebrow>FROM THE OWNERS</Eyebrow>
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-10 sm:mb-14" style={{ color: INK }}>What it sounds like once it works</h2>
        </Reveal>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 90}>
              <TiltCard>
                <div className="m71-card h-full rounded-2xl p-6 sm:p-7 bg-white flex flex-col" style={{ border: `1px solid ${LINE}` }}>
                  <div className="flex gap-0.5 mb-5">
                    {Array.from({ length: 5 }).map((_, s) => <Star key={s} size={14} fill={BRASS} color={BRASS} />)}
                  </div>
                  <p className="m71-serif text-lg leading-snug mb-6 flex-1" style={{ color: INK }}>&ldquo;{t.quote}&rdquo;</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 m71-mono font-bold" style={{ background: INK, color: BRASS_LIGHT, border: `1.5px solid ${BRASS}`, fontSize: "12px" }}>
                      {initials(t.name)}
                    </div>
                    <div>
                      <p className="font-bold text-sm" style={{ color: INK }}>{t.name}</p>
                      <p className="m71-mono mt-0.5" style={{ color: MUTED, fontSize: "10px" }}>{t.role.toUpperCase()}</p>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------- */
/* FAQ                                                           */
/* ---------------------------------------------------------- */
const FAQS = [
  { q: "Are you an agency?", a: "No. We're a small consultancy — one consultant works with you directly, end to end, instead of handing you off between departments." },
  { q: "What does it cost?", a: "It depends on scope. We give you a clear, one-time price after the free call — no retainers, no surprises." },
  { q: "I'm starting from zero. Can you help?", a: "Yes. We regularly take businesses from idea to first sale, including setup, store, product, and training." },
  { q: "How long until I see results?", a: "Most clients see the plan within weeks and early traction within the first couple months, depending on scope." },
  { q: "What is this \"showing up in AI\" thing?", a: "It's making sure your business appears when people ask AI tools like ChatGPT who to hire nearby." },
  { q: "Do I own what you build?", a: "Yes. Every site, system, and account we build is handed over and owned outright by you." },
];

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-xl bg-white overflow-hidden" style={{ border: `1px solid ${open ? BRASS : LINE}`, transition: "border-color 0.3s ease" }}>
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between px-5 sm:px-6 py-4 sm:py-5 text-left">
        <span className="font-bold text-sm sm:text-base pr-4" style={{ color: INK }}>{q}</span>
        <span className="shrink-0" style={{ color: BRASS }}>
          <Plus size={18} className={`m71-plus ${open ? "m71-open" : ""}`} />
        </span>
      </button>
      <div className={`m71-accordion ${open ? "m71-open" : ""}`}>
        <div>
          <div className="px-5 sm:px-6 pb-4 sm:pb-5 text-sm leading-relaxed" style={{ color: MUTED }}>{a}</div>
        </div>
      </div>
    </div>
  );
}

function FaqSection() {
  return (
    <section style={{ backgroundColor: PAPER_DIM }} className="px-5 sm:px-6 py-16 sm:py-24">
      <div className="max-w-3xl mx-auto">
        <Reveal>
          <Eyebrow align="center">QUESTIONS, ANSWERED</Eyebrow>
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-10 sm:mb-12 text-center" style={{ color: INK }}>Frequently asked questions</h2>
        </Reveal>
        <div className="space-y-3">
          {FAQS.map((f, i) => (
            <Reveal key={f.q} delay={i * 40}>
              <FaqItem q={f.q} a={f.a} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------- */
/* Final CTA                                                     */
/* ---------------------------------------------------------- */
function CtaSection() {
  return (
    <section style={{ backgroundColor: INK }} className="m71-grain px-5 sm:px-6 py-16 sm:py-24 text-center relative overflow-hidden">
      <div
        className="m71-float absolute rounded-full opacity-20 pointer-events-none"
        style={{ bottom: "-160px", left: "50%", transform: "translateX(-50%)", width: "600px", height: "300px", background: `radial-gradient(ellipse, ${BRASS} 0%, transparent 70%)` }}
      />
      <div className="max-w-2xl mx-auto relative">
        <Reveal>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-5 leading-tight">
            One call. A clear <span className="m71-serif" style={{ color: BRASS_LIGHT }}>plan</span>. Zero pressure.
          </h2>
          <p className="mb-9 sm:mb-10 max-w-lg mx-auto text-sm sm:text-base" style={{ color: WHITE_60 }}>
            Twenty minutes, no obligation. You leave with a concrete next step, whether you hire us or not.
          </p>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            <Magnetic className="text-sm font-bold px-6 sm:px-7 py-3.5 sm:py-4 rounded-full flex items-center gap-2" style={{ backgroundColor: BRASS, color: INK }}>
              Book the call <ArrowRight size={16} />
            </Magnetic>
            <Magnetic strength={0.2} className="m71-ghost-btn text-white text-sm font-semibold px-6 sm:px-7 py-3.5 sm:py-4 rounded-full" style={{ border: `1px solid ${WHITE_20}` }}>
              Email 71Media.online
            </Magnetic>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------- */
/* Footer                                                        */
/* ---------------------------------------------------------- */
function Footer() {
  return (
    <footer style={{ backgroundColor: INK, color: WHITE_50, borderTop: `1px solid ${WHITE_05}` }} className="px-5 sm:px-6 pt-14 sm:pt-16 pb-8">
      <div className="max-w-6xl mx-auto grid sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10">
        <div>
          <div className="mb-4"><Logo dark /></div>
          <p className="text-sm leading-relaxed max-w-xs mb-5">
            Business growth, branding &amp; consulting for owner-operated companies. USA.
          </p>
          <div className="flex gap-3">
            {[FacebookIcon, TwitterIcon, LinkedinIcon].map((Icon, i) => (
              <a key={i} href="#" className="m71-social-icon w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-200">
                <Icon size={14} />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h5 className="text-white m71-mono font-semibold mb-4" style={{ fontSize: "11px" }}>SERVICES</h5>
          <ul className="space-y-2.5 text-sm">
            {SERVICES.map((s) => <li key={s.title} className="hover:text-white transition-colors duration-200 cursor-pointer w-fit">{s.title}</li>)}
          </ul>
        </div>
        <div>
          <h5 className="text-white m71-mono font-semibold mb-4" style={{ fontSize: "11px" }}>COMPANY</h5>
          <ul className="space-y-2.5 text-sm">
            {["The process", "Questions, answered", "Book your free audit"].map((t) => (
              <li key={t} className="hover:text-white transition-colors duration-200 cursor-pointer w-fit">{t}</li>
            ))}
          </ul>
        </div>
        <div>
          <h5 className="text-white m71-mono font-semibold mb-4" style={{ fontSize: "11px" }}>CONTACT &amp; LEGAL</h5>
          <ul className="space-y-2.5 text-sm">
            {["Call: (918) 904-0358", "Send an email", "Privacy Policy", "Terms of Service"].map((t) => (
              <li key={t} className="hover:text-white transition-colors duration-200 cursor-pointer w-fit">{t}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="max-w-6xl mx-auto mt-10 sm:mt-12 pt-6 text-xs" style={{ borderTop: `1px solid ${WHITE_10}` }}>
        © 2026 71Media.online. All rights reserved.
      </div>
    </footer>
  );
}

/* ---------------------------------------------------------- */
export default function SeventyOneMediaLanding() {
  return (
    <div className="m71-root">
      <FontLoader />
      <ScrollRail />
      <Nav />
      <Hero />
      <IndustryTicker />
      <TrustStrip />
      <ProblemsSection />
      <GaugeStatsSection />
      <ProcessSection />
      <ServicesSection />
      <TestimonialsSection />
      <FaqSection />
      <CtaSection />
      <Footer />
    </div>
  );
}