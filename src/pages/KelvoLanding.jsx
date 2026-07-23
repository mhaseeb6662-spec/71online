import React, { useState, useRef, useEffect } from "react";
import {
  Menu,
  X,
  Plus,
  ArrowRight,
  ArrowUpRight,
  Phone,
  Mail,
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
  Quote,
  Sparkles,
  Check,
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
   DESIGN TOKENS — light theme
   No black/dark backgrounds anywhere. Two neutrals do the work
   (pure white for primary surfaces, a warm-gray for alternating
   sections) and brass stays the single warm accent, used the way
   Stripe uses its purple: sparingly, on the things that matter.
   ============================================================ */
const INK = "#12141A";          // text — primary
const INK_SOFT = "#3F4451";     // text — secondary
const MUTED = "#6B7280";        // text — tertiary / body
const MUTED_LIGHT = "#9BA1AC";  // text — faint / captions

const PAPER = "#FFFFFF";        // primary surface
const PAPER_DIM = "#F6F6F3";    // alternating section surface
const SURFACE = "#FCFCFA";      // card surface on dim sections

const LINE = "#E7E5DD";         // hairline on warm surfaces
const LINE_COOL = "#E5E7EB";    // hairline on cool/white surfaces

const BRASS = "#B8863F";
const BRASS_LIGHT = "#D9AF6C";
const BRASS_DARK = "#96692C";
const BRASS_GRADIENT = `linear-gradient(135deg, ${BRASS_LIGHT} 0%, ${BRASS} 100%)`;
const BRASS_SOFT = "rgba(184,134,63,0.08)";
const BRASS_SOFT_BORDER = "rgba(184,134,63,0.28)";

const SIGNAL = "#3355FF";        // used only for focus rings + one link accent
const GAUGE_LOW = "#C1553D";
const GAUGE_MID = "#D9AF6C";
const GAUGE_HIGH = "#2F9E68";

const SHADOW_XS = "0 1px 2px rgba(18,20,26,0.04)";
const SHADOW_CARD = "0 1px 3px rgba(18,20,26,0.04), 0 16px 40px -20px rgba(18,20,26,0.12)";
const SHADOW_CARD_HOVER = "0 2px 6px rgba(18,20,26,0.06), 0 28px 56px -20px rgba(18,20,26,0.18)";
const SHADOW_BRASS_GLOW = "0 10px 24px -8px rgba(184,134,63,0.45)";
const SHADOW_HERO_CARD = "0 2px 8px rgba(18,20,26,0.05), 0 40px 80px -30px rgba(18,20,26,0.16)";

/* ---------------------------------------------------------- */
/* Fonts + global motion system                                */
/* ---------------------------------------------------------- */
function FontLoader() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,500;1,9..144,600&family=IBM+Plex+Mono:wght@500;600&display=swap');

      html { scroll-behavior: smooth; }
      * { -webkit-tap-highlight-color: transparent; box-sizing: border-box; }

      .m71-root { font-family: 'Inter', sans-serif; background: ${PAPER}; overflow-x: hidden; position: relative; -webkit-font-smoothing: antialiased; }
      .m71-root h1, .m71-root h2, .m71-root h3, .m71-root h4 {
        font-family: 'Inter', sans-serif; letter-spacing: -0.025em;
      }
      .m71-serif { font-family: 'Fraunces', serif; font-style: italic; font-weight: 500; letter-spacing: -0.01em; }
      .m71-mono { font-family: 'IBM Plex Mono', monospace; letter-spacing: 0.03em; }

      /* Soft dot-grid — used behind the hero card to read as a
         calibrated backing rather than empty white space. */
      .m71-grid-bg {
        background-image: radial-gradient(rgba(18,20,26,0.06) 1px, transparent 1px);
        background-size: 20px 20px;
      }

      .m71-reveal {
        opacity: 0; transform: translateY(24px);
        transition: opacity 0.8s cubic-bezier(0.16,1,0.3,1), transform 0.8s cubic-bezier(0.16,1,0.3,1);
        transition-delay: var(--reveal-delay, 0ms);
      }
      .m71-reveal.m71-in { opacity: 1; transform: translateY(0); }

      .m71-card { transition: transform 0.35s cubic-bezier(0.16,1,0.3,1), box-shadow 0.35s ease, border-color 0.35s ease; }
      .m71-card:hover { transform: translateY(-5px); box-shadow: ${SHADOW_CARD_HOVER}; border-color: ${BRASS_SOFT_BORDER}; }

      .m71-tilt { transition: transform 0.25s cubic-bezier(0.16,1,0.3,1); will-change: transform; }

      .m71-btn { transition: transform 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease, opacity 0.2s ease; position: relative; overflow: hidden; }
      .m71-btn:hover { box-shadow: 0 16px 32px -14px rgba(184,134,63,0.5); }
      .m71-btn:active { transform: scale(0.97) !important; }
      .m71-btn:focus-visible, a:focus-visible, button:focus-visible, input:focus-visible, textarea:focus-visible, select:focus-visible {
        outline: 2px solid ${SIGNAL}; outline-offset: 3px;
      }
      .m71-shine::after {
        content: ""; position: absolute; top: 0; left: -60%; width: 40%; height: 100%;
        background: linear-gradient(115deg, transparent, rgba(255,255,255,0.55), transparent);
        transform: skewX(-18deg); transition: left 0.65s ease;
      }
      .m71-shine:hover::after { left: 130%; }

      .m71-ghost-btn { transition: background-color 0.2s ease, border-color 0.2s ease; }
      .m71-ghost-btn:hover { background: ${PAPER_DIM}; border-color: ${INK_SOFT} !important; }
      .m71-social-icon:hover { background: ${PAPER_DIM}; }

      .m71-navlink { position: relative; }
      .m71-navlink::after {
        content: ""; position: absolute; left: 0; bottom: -6px; height: 1px; width: 0%;
        background: ${BRASS}; transition: width 0.25s ease;
      }
      .m71-navlink:hover::after { width: 100%; }
      .m71-nav-shadow { box-shadow: 0 1px 0 ${LINE_COOL}, 0 16px 32px -24px rgba(18,20,26,0.14); }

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
      .m71-float { animation: m71-float 11s ease-in-out infinite; }

      @keyframes m71-pulse-ring {
        0% { box-shadow: 0 0 0 0 rgba(184,134,63,0.4); }
        100% { box-shadow: 0 0 0 10px rgba(184,134,63,0); }
      }
      .m71-pulse { animation: m71-pulse-ring 2.2s ease-out infinite; }

      @keyframes m71-ticker {
        0% { transform: translateX(0); }
        100% { transform: translateX(-50%); }
      }
      .m71-ticker-track { animation: m71-ticker 32s linear infinite; }
      .m71-ticker-mask {
        -webkit-mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
        mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
      }

      /* Orbit rings — the hero's 3D circular signature. Concentric
         rings tilted in 3D space and spun slowly around their own
         axis, each carrying a small orbiting marker. Kept behind
         the content, brass-toned and low-opacity so it reads as
         ambient instrument motion rather than a spinning logo. */
      .m71-orbit-scene {
        perspective: 1400px;
        perspective-origin: 50% 50%;
      }
      .m71-orbit-ring {
        position: absolute;
        top: 50%; left: 50%;
        border-radius: 50%;
        border: 1px solid rgba(184,134,63,0.22);
        transform-style: preserve-3d;
        transform: translate(-50%, -50%) rotateX(68deg) rotateZ(0deg);
        animation: m71-orbit-spin linear infinite;
      }
      .m71-orbit-ring::before {
        content: "";
        position: absolute;
        top: -3px; left: 50%;
        width: 6px; height: 6px;
        margin-left: -3px;
        border-radius: 50%;
        background: ${BRASS_GRADIENT};
        box-shadow: 0 0 10px rgba(184,134,63,0.6);
      }
      @keyframes m71-orbit-spin {
        from { transform: translate(-50%, -50%) rotateX(68deg) rotateZ(0deg); }
        to   { transform: translate(-50%, -50%) rotateX(68deg) rotateZ(360deg); }
      }

      @media (prefers-reduced-motion: reduce) {
        .m71-reveal, .m71-card, .m71-btn, .m71-navlink::after, .m71-accordion, .m71-plus, .m71-mobile-menu, .m71-marker, .m71-fill, .m71-tilt, .m71-float, .m71-ticker-track, .m71-pulse, .m71-shine::after, .m71-orbit-ring {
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
function Reveal({ children, delay = 0, className = "", style = {} }) {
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
    <div ref={ref} className={`m71-reveal ${inView ? "m71-in" : ""} ${className}`} style={{ "--reveal-delay": `${delay}ms`, ...style }}>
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
/* Magnetic button                                              */
/* ---------------------------------------------------------- */
function Magnetic({ children, strength = 0.35, className = "", as = "button", shine = false, ...rest }) {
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
    <Tag ref={ref} className={`m71-btn ${shine ? "m71-shine" : ""} ${className}`} style={{ transition: "transform 0.15s ease-out, box-shadow 0.2s ease, background-color 0.2s ease" }} {...rest}>
      {children}
    </Tag>
  );
}

/* ---------------------------------------------------------- */
/* Orbit rings — the hero's 3D circular signature element.       */
/* Three concentric rings, tilted into 3D and spinning at        */
/* slightly different speeds so the motion never quite repeats.  */
/* Purely decorative and non-interactive; sits behind content.   */
/* ---------------------------------------------------------- */
function OrbitRings3D({ size = 620 }) {
  const rings = [
    { d: size, duration: 34, reverse: false },
    { d: size * 0.72, duration: 24, reverse: true },
    { d: size * 0.46, duration: 16, reverse: false },
  ];
  return (
    <div
      className="m71-orbit-scene absolute inset-0 flex items-center justify-center pointer-events-none"
      aria-hidden="true"
    >
      <div className="relative" style={{ width: size, height: size }}>
        {rings.map((r, i) => (
          <div
            key={i}
            className="m71-orbit-ring"
            style={{
              width: r.d,
              height: r.d,
              animationDuration: `${r.duration}s`,
              animationDirection: r.reverse ? "reverse" : "normal",
            }}
          />
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------- */
/* Scroll progress rail                                         */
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
    <div className="fixed top-0 left-0 w-full z-[60] pointer-events-none" style={{ height: "2px", background: LINE_COOL }}>
      <div style={{ height: "100%", width: `${pct}%`, background: BRASS_GRADIENT, transition: "width 0.1s linear" }} />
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
    <p ref={ref} className="text-3xl sm:text-4xl font-extrabold tracking-tight" style={{ color: INK }}>
      {display ?? "0"}
    </p>
  );
}

/* ---------------------------------------------------------- */
/* Signature element: the Signal Gauge — light-theme instrument  */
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
  const trackHeight = size === "small" ? "6px" : "9px";

  return (
    <div ref={ref}>
      <div className="flex items-center justify-between mb-2.5">
        <span className="m71-mono font-semibold" style={{ color: GAUGE_LOW, fontSize: "10px" }}>{lowLabel}</span>
        {readout && <span className="m71-mono font-semibold" style={{ color: MUTED_LIGHT, fontSize: "10px" }}>{readout}</span>}
        <span className="m71-mono font-semibold" style={{ color: GAUGE_HIGH, fontSize: "10px" }}>{highLabel}</span>
      </div>
      <div className="relative w-full rounded-full overflow-hidden" style={{ height: trackHeight, background: PAPER_DIM, boxShadow: `inset 0 1px 2px rgba(18,20,26,0.08)` }}>
        <div
          className="m71-fill absolute inset-y-0 left-0 rounded-full"
          style={{
            width: inView ? `${value}%` : "0%",
            background: `linear-gradient(90deg, ${GAUGE_LOW}, ${GAUGE_MID} 55%, ${GAUGE_HIGH})`,
            boxShadow: `0 0 10px rgba(217,175,108,0.45)`,
            "--gauge-delay": "150ms",
          }}
        />
        <div className="absolute inset-0 flex items-center justify-between" style={{ paddingLeft: "2px", paddingRight: "2px" }}>
          {ticks.map((_, i) => (
            <span key={i} style={{ width: "1px", height: "100%", background: "rgba(255,255,255,0.55)" }} />
          ))}
        </div>
      </div>
      <div
        className="m71-marker relative"
        style={{ left: inView ? `calc(${value}% - 7px)` : "-7px", "--gauge-delay": "150ms" }}
      >
        <div className="m71-pulse rounded-full border-2" style={{ width: "14px", height: "14px", marginTop: "-9px", borderColor: BRASS, background: PAPER, boxShadow: SHADOW_XS }} />
      </div>
    </div>
  );
}

function TickRule({ align = "left" }) {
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
            background: i === 4 ? BRASS : LINE,
            opacity: inView ? 1 : 0,
            transform: inView ? "none" : "translateY(4px)",
            "--tick-delay": `${i * 25}ms`,
          }}
        />
      ))}
    </div>
  );
}

function Eyebrow({ children, align = "left" }) {
  return (
    <div className={`flex flex-col gap-3 mb-5 ${align === "center" ? "items-center" : ""}`}>
      <span className="m71-mono font-semibold" style={{ color: BRASS, fontSize: "11px" }}>{children}</span>
      <TickRule align={align} />
    </div>
  );
}

/* Gradient-tinted icon badge reused across cards. */
function IconBadge({ Icon, size = 44 }) {
  return (
    <div
      className="shrink-0 rounded-xl flex items-center justify-center"
      style={{
        width: size,
        height: size,
        background: `linear-gradient(135deg, ${BRASS_SOFT}, rgba(184,134,63,0.14))`,
        border: `1px solid ${BRASS_SOFT_BORDER}`,
      }}
    >
      <Icon size={size * 0.42} color={BRASS_DARK} strokeWidth={1.8} />
    </div>
  );
}

/* ---------------------------------------------------------- */
/* Nav                                                          */
/* ---------------------------------------------------------- */
const NAV_LINKS = ["How it works", "Features", "Pricing", "FAQ"];

function Logo() {
  return (
    <div className="flex items-center gap-2 sm:gap-2.5 font-extrabold text-base sm:text-lg tracking-tight" style={{ color: INK }}>
      <span className="relative w-6 h-6 rounded-md flex items-center justify-center shrink-0" style={{ background: BRASS_GRADIENT, boxShadow: "0 4px 10px -2px rgba(184,134,63,0.5)" }}>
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
      style={{ backgroundColor: "rgba(255,255,255,0.82)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)" }}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 sm:px-6 py-3.5 sm:py-4">
        <Logo />
        <nav className="hidden md:flex items-center gap-9 text-sm font-medium" style={{ color: INK }}>
          {NAV_LINKS.map((l) => (
            <a key={l} href="#" className="m71-navlink">{l}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <Magnetic strength={0.25} shine className="hidden sm:flex items-center gap-2 text-white text-xs font-bold px-4 sm:px-5 py-2.5 sm:py-3 rounded-full" style={{ background: BRASS_GRADIENT, boxShadow: SHADOW_BRASS_GLOW, color: INK }}>
            Book a free call <ArrowUpRight size={14} />
          </Magnetic>
          <button className="md:hidden shrink-0" style={{ color: INK }} onClick={() => setMenuOpen((v) => !v)} aria-label="Toggle menu">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      <div className="m71-mobile-menu md:hidden px-4 sm:px-6" style={{ maxHeight: menuOpen ? "300px" : "0px", opacity: menuOpen ? 1 : 0 }}>
        <div className="flex flex-col gap-4 pb-5 text-sm font-medium" style={{ color: INK, borderTop: `1px solid ${LINE_COOL}`, paddingTop: "16px" }}>
          {NAV_LINKS.map((l) => <a key={l} href="#">{l}</a>)}
          <button className="m71-btn text-sm font-bold px-5 py-3 rounded-full w-fit" style={{ background: BRASS_GRADIENT, color: INK }}>
            Book a free call
          </button>
        </div>
      </div>
    </header>
  );
}

/* ---------------------------------------------------------- */
/* Hero — soft gradient-mesh wash on white, no dark surface.     */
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

  const trustPills = ["40+ owners coached", "4.9 / 5 avg rating", "No contracts"];

  return (
    <section ref={sectionRef} style={{ backgroundColor: PAPER }} className="px-5 sm:px-6 pt-16 sm:pt-24 pb-16 sm:pb-28 relative overflow-hidden">
      {/* soft mesh gradient wash — brass + a whisper of blue, never dark */}
      <div
        ref={glowRef}
        className="m71-float absolute top-0 right-0 rounded-full opacity-60 pointer-events-none"
        style={{ width: "560px", height: "560px", background: `radial-gradient(circle, rgba(217,175,108,0.28) 0%, transparent 70%)`, transition: "transform 0.6s cubic-bezier(0.16,1,0.3,1)" }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: `radial-gradient(1000px 460px at 15% 0%, rgba(51,85,255,0.05), transparent)` }}
      />
      <OrbitRings3D size={640} />
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-14 lg:gap-16 items-center relative">
        <Reveal>
          <span className="m71-mono inline-flex items-center gap-2 font-semibold px-3.5 py-1.5 rounded-full mb-6 sm:mb-7" style={{ color: BRASS_DARK, border: `1px solid ${BRASS_SOFT_BORDER}`, background: BRASS_SOFT, fontSize: "10px" }}>
            <Sparkles size={12} /> BUSINESS GROWTH · BRANDING · CONSULTING — USA
          </span>
          <h1 className="text-[2.75rem] leading-[1.05] sm:text-6xl md:text-[4.2rem] md:leading-[1.02] font-extrabold mb-6 sm:mb-7" style={{ color: INK }}>
            Stop guessing.<br />
            Start <span className="m71-serif" style={{ color: BRASS }}>measuring</span>.
          </h1>
          <p className="text-base sm:text-lg max-w-md mb-9 sm:mb-10 leading-relaxed" style={{ color: MUTED }}>
            71Media.online gives owner-operated businesses a real growth instrument — not another agency retainer. One free call gets you a plan built on your numbers.
          </p>
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-9 sm:mb-11">
            <Magnetic shine className="text-sm font-bold px-7 sm:px-8 py-3.5 sm:py-4 rounded-full flex items-center gap-2" style={{ background: BRASS_GRADIENT, color: INK, boxShadow: SHADOW_BRASS_GLOW }}>
              Book a free call <ArrowRight size={16} />
            </Magnetic>
            <Magnetic strength={0.2} className="m71-ghost-btn flex items-center gap-2 text-sm font-semibold px-6 sm:px-7 py-3.5 sm:py-4 rounded-full" style={{ border: `1px solid ${LINE_COOL}`, color: INK }}>
              <Phone size={15} /> (918) 904-0358
            </Magnetic>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            {trustPills.map((t) => (
              <span key={t} className="m71-mono inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full" style={{ fontSize: "9.5px", color: MUTED, border: `1px solid ${LINE_COOL}`, background: PAPER_DIM }}>
                <span className="w-1 h-1 rounded-full" style={{ background: BRASS }} />
                {t.toUpperCase()}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal delay={150}>
          <TiltCard maxTilt={8}>
            <div className="m71-grid-bg rounded-2xl p-6 sm:p-7" style={{ backgroundColor: PAPER, border: `1px solid ${LINE_COOL}`, boxShadow: SHADOW_HERO_CARD }}>
              <div style={{ transform: "translateZ(28px)" }}>
                <div className="flex items-center justify-between mb-1">
                  <p className="m71-mono font-semibold" style={{ color: BRASS_DARK, fontSize: "11px" }}>YOUR GROWTH SIGNAL</p>
                  <span className="w-1.5 h-1.5 rounded-full m71-pulse" style={{ background: GAUGE_HIGH }} />
                </div>
                <h3 className="font-bold text-base sm:text-lg mb-5 sm:mb-6" style={{ color: INK }}>Where is your business reading right now?</h3>
                <SignalGauge value={32} readout="LIVE READ" />
                <div className="grid grid-cols-3 gap-2 sm:gap-3 mt-7 sm:mt-8 mb-7 sm:mb-8">
                  {[["Calls / mo", "9"], ["Close rate", "18%"], ["Ad ROI", "1.1x"]].map(([label, val]) => (
                    <div key={label} className="rounded-xl p-2.5 sm:p-3" style={{ background: PAPER_DIM, border: `1px solid ${LINE_COOL}` }}>
                      <p className="text-lg sm:text-xl font-extrabold" style={{ color: INK }}>{val}</p>
                      <p className="m71-mono mt-1" style={{ color: MUTED_LIGHT, fontSize: "8px" }}>{label.toUpperCase()}</p>
                    </div>
                  ))}
                </div>
                <form className="space-y-3">
                  <input
                    type="text"
                    placeholder="First name"
                    className="w-full rounded-lg px-4 py-3 text-sm outline-none"
                    style={{ background: PAPER_DIM, border: `1px solid ${LINE_COOL}`, color: INK }}
                  />
                  <input
                    type="text"
                    placeholder="Phone number"
                    className="w-full rounded-lg px-4 py-3 text-sm outline-none"
                    style={{ background: PAPER_DIM, border: `1px solid ${LINE_COOL}`, color: INK }}
                  />
                  <Magnetic as="span" strength={0.15} shine className="w-full text-sm font-bold py-3.5 rounded-lg flex items-center justify-center gap-2 cursor-pointer" style={{ background: BRASS_GRADIENT, color: INK }}>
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
/* Industry ticker                                               */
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
    <div style={{ backgroundColor: PAPER_DIM, borderTop: `1px solid ${LINE_COOL}`, borderBottom: `1px solid ${LINE_COOL}` }} className="m71-ticker-mask overflow-hidden py-4">
      <div className="flex items-center gap-10 m71-ticker-track" style={{ width: "max-content" }}>
        {items.map(([Icon, label], i) => (
          <div key={i} className="flex items-center gap-2.5 shrink-0 px-2">
            <Icon size={14} color={BRASS} strokeWidth={1.8} />
            <span className="m71-mono" style={{ color: MUTED, fontSize: "10px" }}>{label.toUpperCase()}</span>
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
    <section style={{ backgroundColor: PAPER, borderBottom: `1px solid ${LINE_COOL}` }} className="px-5 sm:px-6 py-10 sm:py-12">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4">
        {stats.map(([n, l], i) => (
          <Reveal key={l} delay={i * 60} className="px-5 sm:px-8 py-2" style={{ borderLeft: i !== 0 ? `1px solid ${LINE_COOL}` : "none" }}>
            <StatNumber value={n} />
            <p className="m71-mono mt-1.5" style={{ color: MUTED, fontSize: "9px" }}>{l.toUpperCase()}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------- */
/* About — mission statement + the "why owners call us" cards    */
/* ---------------------------------------------------------- */
const PROBLEMS = [
  { icon: Droplets, title: "Money leaking before it reaches you", body: "We trace every dollar from ad click to invoice and plug the leak. Your margin comes home." },
  { icon: Users, title: "Strangers picking the shop next door", body: "We rebuild your positioning so you're the obvious call, not the third quote." },
  { icon: Compass, title: "Tired of guessing what to do next", body: "You get a written plan with a number attached to every line. Busy becomes growth." },
];

function AboutSection() {
  return (
    <section id="about" style={{ backgroundColor: PAPER }} className="px-5 sm:px-6 py-20 sm:py-28">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <Eyebrow>ABOUT 71MEDIA.ONLINE</Eyebrow>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold max-w-xl" style={{ color: INK }}>
              Most growth problems are <span className="m71-serif" style={{ color: BRASS }}>plan</span> problems.
            </h2>
            <p className="text-sm sm:text-base max-w-sm leading-relaxed" style={{ color: MUTED }}>
              We're a small, owner-facing consultancy — not a call-center agency. Every engagement starts with your real numbers, not a template.
            </p>
          </div>
        </Reveal>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6">
          {PROBLEMS.map((p, i) => (
            <Reveal key={p.title} delay={i * 90}>
              <TiltCard>
                <div className="m71-card h-full rounded-2xl p-7 sm:p-8" style={{ background: PAPER, border: `1px solid ${LINE_COOL}`, boxShadow: SHADOW_CARD }}>
                  <div className="mb-6"><IconBadge Icon={p.icon} /></div>
                  <h4 className="font-bold text-lg mb-2.5" style={{ color: INK }}>{p.title}</h4>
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
/* Proof — gauges as evidence, on soft neutral surfaces          */
/* ---------------------------------------------------------- */
const GAUGES = [
  { label: "Inbound calls", before: "9/mo", after: "31/mo", value: 82 },
  { label: "Close rate", before: "18%", after: "44%", value: 74 },
  { label: "Cost per lead", before: "$61", after: "$19", value: 88 },
];

function ProofSection() {
  return (
    <section style={{ backgroundColor: PAPER_DIM }} className="px-5 sm:px-6 py-20 sm:py-28">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <Eyebrow>MEASURED, NOT ESTIMATED</Eyebrow>
          <h2 className="text-3xl sm:text-4xl font-extrabold max-w-xl mb-12 sm:mb-16" style={{ color: INK }}>
            Averages across the last 12 months of client engagements.
          </h2>
        </Reveal>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6">
          {GAUGES.map((g, i) => (
            <Reveal key={g.label} delay={i * 100}>
              <TiltCard>
                <div className="m71-card h-full rounded-2xl p-7 sm:p-8" style={{ background: PAPER, border: `1px solid ${LINE_COOL}`, boxShadow: SHADOW_CARD }}>
                  <p className="m71-mono mb-1.5" style={{ color: MUTED_LIGHT, fontSize: "10px" }}>{g.label.toUpperCase()}</p>
                  <div className="flex items-baseline gap-2.5 sm:gap-3 mb-6 sm:mb-7">
                    <span className="text-lg sm:text-xl" style={{ color: MUTED_LIGHT, textDecoration: "line-through" }}>{g.before}</span>
                    <ArrowRight size={16} color={BRASS} />
                    <span className="text-2xl sm:text-3xl font-extrabold" style={{ color: INK }}>{g.after}</span>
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
/* Process — How it works                                        */
/* ---------------------------------------------------------- */
const STEPS = [
  { n: "01", icon: PhoneCall, title: "The call", body: "Twenty minutes on your business. Free, and useful even if you never hire us." },
  { n: "02", icon: FileText, title: "The plan", body: "A written plan in plain English — what to fix, what it costs, what it returns." },
  { n: "03", icon: Hammer, title: "The build", body: "We build it and hand over the keys. It keeps working after we leave." },
];

function ProcessSection() {
  return (
    <section id="how-it-works" style={{ backgroundColor: PAPER }} className="px-5 sm:px-6 py-20 sm:py-28">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <Eyebrow>THE SEQUENCE</Eyebrow>
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-14 sm:mb-16" style={{ color: INK }}>How it works</h2>
        </Reveal>
        <div className="relative grid sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-8">
          <div className="hidden md:block absolute top-[38px] left-0 right-0" style={{ height: "1px", background: `linear-gradient(90deg, ${LINE_COOL}, ${BRASS}, ${LINE_COOL})`, opacity: 0.7 }} />
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 100}>
              <div className="relative px-1 py-2 h-full">
                <div className="flex items-center gap-3 mb-6 sm:mb-7 relative" style={{ background: PAPER }}>
                  <div className="w-10 h-10 rounded-full flex items-center justify-center relative z-10" style={{ background: BRASS_GRADIENT, boxShadow: "0 6px 16px -6px rgba(184,134,63,0.5)" }}>
                    <s.icon size={17} color={"#fff"} strokeWidth={2} />
                  </div>
                  <span className="m71-mono text-xs font-bold" style={{ color: BRASS }}>{s.n}</span>
                </div>
                <h4 className="font-bold text-lg mb-2.5" style={{ color: INK }}>{s.title}</h4>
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
/* Features (Services)                                           */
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
    <section id="features" style={{ backgroundColor: PAPER_DIM }} className="px-5 sm:px-6 py-20 sm:py-28">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <Eyebrow>WHAT WE DO</Eyebrow>
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-12 sm:mb-16 max-w-lg" style={{ color: INK }}>
            Six instruments. Run one, or run the full panel.
          </h2>
        </Reveal>
        <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={(i % 2) * 80 + Math.floor(i / 2) * 60}>
              <TiltCard maxTilt={5}>
                <div className="m71-card group relative flex gap-4 sm:gap-5 p-6 sm:p-7 rounded-2xl h-full overflow-hidden" style={{ background: PAPER, border: `1px solid ${LINE_COOL}`, boxShadow: SHADOW_CARD }}>
                  <span className="absolute left-0 top-0 bottom-0" style={{ width: "3px", background: BRASS_GRADIENT }} />
                  <IconBadge Icon={s.icon} size={42} />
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
/* Pricing — framed around the real model (free call → custom    */
/* quote → project build), since there are no fixed packages.    */
/* ---------------------------------------------------------- */
const PRICING_TIERS = [
  {
    name: "Strategy call",
    price: "Free",
    cadence: "20 minutes",
    highlight: false,
    body: "A straight look at your numbers and where the growth is actually leaking.",
    features: ["Live growth-signal read", "Written summary after the call", "No obligation to continue"],
    cta: "Book the free call",
  },
  {
    name: "Growth plan",
    price: "Custom quote",
    cadence: "one-time",
    highlight: true,
    body: "The plan the free call leads to — priced once you both agree on scope, not from a rate card.",
    features: ["Full written plan with numbers attached", "Prioritized by return, not by hours", "No retainer required to start"],
    cta: "Get my plan priced",
  },
  {
    name: "Build & run",
    price: "Project-based",
    cadence: "fixed scope",
    highlight: false,
    body: "We build what the plan calls for and hand over the keys — you own everything at the end.",
    features: ["Fixed price agreed up front", "You own every asset outright", "Optional ongoing support, month to month"],
    cta: "Ask about a build",
  },
];

function PricingSection() {
  return (
    <section id="pricing" style={{ backgroundColor: PAPER }} className="px-5 sm:px-6 py-20 sm:py-28">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <Eyebrow align="center">HOW PRICING WORKS</Eyebrow>
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-4" style={{ color: INK }}>No retainers. No rate card.</h2>
            <p className="text-sm sm:text-base max-w-lg mx-auto leading-relaxed" style={{ color: MUTED }}>
              Every engagement starts free and every price after that is quoted against real scope — never a subscription you forget to cancel.
            </p>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-5 sm:gap-6 items-stretch">
          {PRICING_TIERS.map((t, i) => (
            <Reveal key={t.name} delay={i * 90}>
              <TiltCard maxTilt={t.highlight ? 6 : 4}>
                <div
                  className="m71-card h-full rounded-2xl p-7 sm:p-8 flex flex-col relative"
                  style={{
                    background: t.highlight ? `linear-gradient(160deg, ${PAPER}, ${BRASS_SOFT})` : PAPER,
                    border: t.highlight ? `1.5px solid ${BRASS}` : `1px solid ${LINE_COOL}`,
                    boxShadow: t.highlight ? SHADOW_CARD_HOVER : SHADOW_CARD,
                  }}
                >
                  {t.highlight && (
                    <span className="m71-mono absolute -top-3 left-7 px-3 py-1 rounded-full font-semibold" style={{ fontSize: "9.5px", background: BRASS_GRADIENT, color: "#fff" }}>
                      MOST COMMON
                    </span>
                  )}
                  <p className="m71-mono mb-3" style={{ color: BRASS_DARK, fontSize: "10px" }}>{t.name.toUpperCase()}</p>
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="text-3xl font-extrabold" style={{ color: INK }}>{t.price}</span>
                  </div>
                  <p className="m71-mono mb-6" style={{ color: MUTED_LIGHT, fontSize: "10px" }}>{t.cadence.toUpperCase()}</p>
                  <p className="text-sm leading-relaxed mb-6" style={{ color: MUTED }}>{t.body}</p>
                  <ul className="space-y-2.5 mb-8 flex-1">
                    {t.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm" style={{ color: INK_SOFT }}>
                        <Check size={15} color={BRASS} className="mt-0.5 shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Magnetic
                    strength={0.15}
                    shine={t.highlight}
                    className="w-full text-sm font-bold py-3.5 rounded-full flex items-center justify-center gap-2"
                    style={t.highlight ? { background: BRASS_GRADIENT, color: "#fff", boxShadow: SHADOW_BRASS_GLOW } : { background: PAPER_DIM, color: INK, border: `1px solid ${LINE_COOL}` }}
                  >
                    {t.cta} <ArrowRight size={14} />
                  </Magnetic>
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
/* Testimonials                                                  */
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
    <section style={{ backgroundColor: PAPER_DIM }} className="px-5 sm:px-6 py-20 sm:py-28">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <Eyebrow>FROM THE OWNERS</Eyebrow>
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-12 sm:mb-16" style={{ color: INK }}>What it sounds like once it works</h2>
        </Reveal>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 90}>
              <TiltCard>
                <div className="m71-card h-full rounded-2xl p-7 sm:p-8 flex flex-col relative overflow-hidden" style={{ background: PAPER, border: `1px solid ${LINE_COOL}`, boxShadow: SHADOW_CARD }}>
                  <Quote size={40} color={PAPER_DIM} className="absolute top-4 right-5" fill={PAPER_DIM} />
                  <div className="flex gap-0.5 mb-5 relative">
                    {Array.from({ length: 5 }).map((_, s) => <Star key={s} size={14} fill={BRASS} color={BRASS} />)}
                  </div>
                  <p className="m71-serif text-lg leading-snug mb-7 flex-1 relative" style={{ color: INK }}>&ldquo;{t.quote}&rdquo;</p>
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 m71-mono font-bold"
                      style={{
                        color: "#fff",
                        fontSize: "12px",
                        background: BRASS_GRADIENT,
                      }}
                    >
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
    <div className="rounded-xl overflow-hidden" style={{ background: PAPER, border: `1px solid ${open ? BRASS : LINE_COOL}`, boxShadow: open ? SHADOW_CARD : "none", transition: "border-color 0.3s ease, box-shadow 0.3s ease" }}>
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between px-5 sm:px-6 py-4 sm:py-5 text-left">
        <span className="font-bold text-sm sm:text-base pr-4" style={{ color: INK }}>{q}</span>
        <span className="shrink-0 w-7 h-7 rounded-full flex items-center justify-center" style={{ background: open ? BRASS_GRADIENT : PAPER_DIM, color: open ? "#fff" : BRASS, transition: "background 0.3s ease" }}>
          <Plus size={16} className={`m71-plus ${open ? "m71-open" : ""}`} />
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
    <section id="faq" style={{ backgroundColor: PAPER_DIM }} className="px-5 sm:px-6 py-20 sm:py-28">
      <div className="max-w-3xl mx-auto">
        <Reveal>
          <Eyebrow align="center">QUESTIONS, ANSWERED</Eyebrow>
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-12 sm:mb-14 text-center" style={{ color: INK }}>Frequently asked questions</h2>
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
/* Contact — closing CTA merged with a real contact panel        */
/* (phone, email, socials) and the lead-capture form.             */
/* ---------------------------------------------------------- */
function ContactSection() {
  return (
    <section id="contact" style={{ backgroundColor: PAPER }} className="px-5 sm:px-6 py-20 sm:py-28 relative overflow-hidden">
      <div
        className="m71-float absolute rounded-full opacity-50 pointer-events-none"
        style={{ top: "-140px", right: "-100px", width: "480px", height: "480px", background: `radial-gradient(circle, rgba(217,175,108,0.22) 0%, transparent 70%)` }}
      />
      <div className="max-w-5xl mx-auto relative">
        <Reveal>
          <div className="rounded-3xl p-8 sm:p-14 grid lg:grid-cols-2 gap-10 lg:gap-14" style={{ background: PAPER, border: `1px solid ${LINE_COOL}`, boxShadow: SHADOW_CARD_HOVER }}>
            <div>
              <Eyebrow>GET IN TOUCH</Eyebrow>
              <h2 className="text-3xl sm:text-4xl font-extrabold mb-5 leading-tight" style={{ color: INK }}>
                One call. A clear <span className="m71-serif" style={{ color: BRASS }}>plan</span>. Zero pressure.
              </h2>
              <p className="mb-8 max-w-md text-sm sm:text-base leading-relaxed" style={{ color: MUTED }}>
                Twenty minutes, no obligation. You leave with a concrete next step, whether you hire us or not.
              </p>
              <div className="space-y-3 mb-8">
                <a href="tel:19189040358" className="flex items-center gap-3 text-sm font-semibold" style={{ color: INK }}>
                  <span className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: BRASS_SOFT }}><Phone size={15} color={BRASS_DARK} /></span>
                  (918) 904-0358
                </a>
                <a href="mailto:hello@71media.online" className="flex items-center gap-3 text-sm font-semibold" style={{ color: INK }}>
                  <span className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: BRASS_SOFT }}><Mail size={15} color={BRASS_DARK} /></span>
                  hello@71media.online
                </a>
              </div>
              <div className="flex gap-3">
                {[FacebookIcon, TwitterIcon, LinkedinIcon].map((Icon, i) => (
                  <a key={i} href="#" className="m71-social-icon w-9 h-9 rounded-full flex items-center justify-center" style={{ border: `1px solid ${LINE_COOL}`, color: INK_SOFT }}>
                    <Icon size={14} />
                  </a>
                ))}
              </div>
            </div>

            <div className="rounded-2xl p-6 sm:p-7" style={{ background: PAPER_DIM, border: `1px solid ${LINE_COOL}` }}>
              <p className="font-bold text-sm mb-5" style={{ color: INK }}>Book your free growth audit</p>
              <form className="space-y-3">
                <input type="text" placeholder="First name" className="w-full rounded-lg px-4 py-3 text-sm outline-none" style={{ background: PAPER, border: `1px solid ${LINE_COOL}`, color: INK }} />
                <input type="text" placeholder="Phone number" className="w-full rounded-lg px-4 py-3 text-sm outline-none" style={{ background: PAPER, border: `1px solid ${LINE_COOL}`, color: INK }} />
                <input type="email" placeholder="Email address" className="w-full rounded-lg px-4 py-3 text-sm outline-none" style={{ background: PAPER, border: `1px solid ${LINE_COOL}`, color: INK }} />
                <Magnetic as="span" strength={0.15} shine className="w-full text-sm font-bold py-3.5 rounded-lg flex items-center justify-center gap-2 cursor-pointer" style={{ background: BRASS_GRADIENT, color: "#fff", boxShadow: SHADOW_BRASS_GLOW }}>
                  Book the call <ArrowRight size={14} />
                </Magnetic>
              </form>
            </div>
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
    <footer style={{ backgroundColor: PAPER_DIM, color: MUTED, position: "relative", borderTop: `1px solid ${LINE_COOL}` }} className="px-5 sm:px-6 pt-14 sm:pt-16 pb-8">
      <div className="max-w-6xl mx-auto grid sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10">
        <div>
          <div className="mb-4"><Logo /></div>
          <p className="text-sm leading-relaxed max-w-xs mb-5">
            Business growth, branding &amp; consulting for owner-operated companies. USA.
          </p>
          <div className="flex gap-3">
            {[FacebookIcon, TwitterIcon, LinkedinIcon].map((Icon, i) => (
              <a key={i} href="#" className="m71-social-icon w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-200" style={{ border: `1px solid ${LINE_COOL}`, color: INK_SOFT }}>
                <Icon size={14} />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h5 className="m71-mono font-semibold mb-4" style={{ fontSize: "11px", color: INK }}>SERVICES</h5>
          <ul className="space-y-2.5 text-sm">
            {SERVICES.map((s) => <li key={s.title} className="hover:opacity-70 transition-opacity duration-200 cursor-pointer w-fit" style={{ color: MUTED }}>{s.title}</li>)}
          </ul>
        </div>
        <div>
          <h5 className="m71-mono font-semibold mb-4" style={{ fontSize: "11px", color: INK }}>COMPANY</h5>
          <ul className="space-y-2.5 text-sm">
            {["The process", "Pricing", "Questions, answered", "Book your free audit"].map((t) => (
              <li key={t} className="hover:opacity-70 transition-opacity duration-200 cursor-pointer w-fit" style={{ color: MUTED }}>{t}</li>
            ))}
          </ul>
        </div>
        <div>
          <h5 className="m71-mono font-semibold mb-4" style={{ fontSize: "11px", color: INK }}>CONTACT &amp; LEGAL</h5>
          <ul className="space-y-2.5 text-sm">
            {["Call: (918) 904-0358", "Send an email", "Privacy Policy", "Terms of Service"].map((t) => (
              <li key={t} className="hover:opacity-70 transition-opacity duration-200 cursor-pointer w-fit" style={{ color: MUTED }}>{t}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="max-w-6xl mx-auto mt-10 sm:mt-12 pt-6 text-xs" style={{ borderTop: `1px solid ${LINE_COOL}` }}>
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
      <AboutSection />
      <ProofSection />
      <ProcessSection />
      <ServicesSection />
      <PricingSection />
      <TestimonialsSection />
      <FaqSection />
      <ContactSection />
      <Footer />
    </div>
  );
}