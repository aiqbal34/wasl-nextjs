"use client";

import React, {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { Avatar, Btn, Eyebrow, Tag, Toast, Wordmark } from "./atoms";
import {
  ALUMNI,
  applyPalette,
  CAREER_INTERESTS,
  CONTACT_PREF,
  HELP_TOPICS,
  YEARS,
  type Alum,
} from "./data";

// ─── Animated background ───
function BackgroundCanvas() {
  const ref = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let w = 0;
    let h = 0;
    const dpr = window.devicePixelRatio || 1;
    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const N = 32;
    const pts = Array.from({ length: N }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.15,
      vy: (Math.random() - 0.5) * 0.15,
      r: Math.random() * 1.6 + 0.6,
    }));

    const getCss = (v: string) =>
      getComputedStyle(document.documentElement).getPropertyValue(v).trim();

    let raf = 0;
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      const accent = getCss("--accent") || "#1d3d2a";
      const ink = getCss("--ink") || "#131311";

      for (const p of pts) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
      }

      for (let i = 0; i < N; i++) {
        for (let j = i + 1; j < N; j++) {
          const a = pts[i];
          const b = pts[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          const maxD = 200;
          if (d2 < maxD * maxD) {
            const alpha = (1 - Math.sqrt(d2) / maxD) * 0.18;
            ctx.strokeStyle = accent;
            ctx.globalAlpha = alpha;
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 0.4;
      ctx.fillStyle = ink;
      for (const p of pts) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(tick);
    };
    tick();

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      canvas.style.filter = `hue-rotate(${p * 90}deg) saturate(${1 + p * 0.4})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  return <canvas ref={ref} className="bg-canvas" />;
}

function ParallaxArabic() {
  const [y, setY] = useState(0);
  useEffect(() => {
    const onScroll = () => setY(window.scrollY * 0.08);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div
      className="bg-arabic"
      style={{ transform: `translate3d(0, ${-y}px, 0)` }}
    >
      وَصل
    </div>
  );
}

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const dCls = delay ? ` d${delay}` : "";
  return (
    <div
      ref={ref}
      className={`reveal${dCls}${shown ? " in" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

const SECTIONS = [
  { id: "hero", label: "Welcome" },
  { id: "about", label: "About" },
  { id: "ask", label: "The ask" },
  { id: "wait", label: "Matching" },
  { id: "matches", label: "Matched" },
  { id: "profile", label: "Mentor" },
  { id: "messages", label: "Connection" },
  { id: "alumni", label: "For alumni" },
  { id: "admin", label: "Console" },
] as const;

type SectionId = (typeof SECTIONS)[number]["id"];

function ScrollRail({
  active,
  onJump,
}: {
  active: SectionId;
  onJump: (id: SectionId) => void;
}) {
  return (
    <nav className="scroll-rail">
      {SECTIONS.map((s) => (
        <button
          key={s.id}
          className={active === s.id ? "on" : ""}
          onClick={() => onJump(s.id)}
        >
          <span className="pip" />
          <span className="lbl">{s.label}</span>
        </button>
      ))}
    </nav>
  );
}

// ─── Hero ───
function HeroSection({ onJump }: { onJump: (id: SectionId) => void }) {
  return (
    <div className="dark-hero">
      <div className="blob" />
      <div className="ar-mark">وَصل</div>

      <div className="hero-content">
        <div className="topline">
          <div style={{ position: "relative", zIndex: 3 }}>
            <Wordmark />
          </div>

          <div className="nav-row hw">
            <button
              type="button"
              className="hw-nav-link"
              onClick={() => onJump("about")}
            >
              <span className="hw-lbl">about</span>
            </button>
            <button
              type="button"
              className="hw-nav-link"
              onClick={() => onJump("ask")}
            >
              <span className="hw-lbl">become mentee</span>
            </button>
            <button
              type="button"
              className="hw-nav-link"
              onClick={() => onJump("alumni")}
            >
              <span className="hw-lbl">become mentor</span>
            </button>
            <button
              type="button"
              className="hw-nav-link"
              onClick={() => onJump("admin")}
            >
              <span className="hw-lbl">mtc get connected</span>
            </button>
            <button className="apply-pill" onClick={() => onJump("ask")}>
              Ask now <span className="arr">→</span>
            </button>
          </div>
        </div>

        <div style={{ position: "relative", zIndex: 2 }}>
          <h1 className="handwritten-display">
            connect
            <span className="l2">with mtc</span>
          </h1>

          <div className="bottom">
            <div>
              <p className="tagline">
                Wasl pairs MTC students with alumni who&apos;ve already answered
                the question you&apos;re about to ask — about internships,
                interviews, switching tracks, or whether grad school is worth
                it.
              </p>
              <div style={{ marginTop: 24 }}>
                <button className="apply-pill" onClick={() => onJump("ask")}>
                  Ask now <span className="arr">→</span>
                </button>
              </div>
            </div>
            <button className="scroll-chev" onClick={() => onJump("ask")}>
              ↓
            </button>
          </div>
        </div>
      </div>

      <div className="corner-mark">
        Wasl · وَصل
        <br />
        MTC mentorship · est. 2026
      </div>
    </div>
  );
}

// ─── About MTC ───
function AboutSection() {
  return (
    <div className="section">
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.2fr 1fr",
          gap: 80,
          alignItems: "flex-start",
        }}
      >
        <Reveal>
          <Eyebrow>01 · About MTC</Eyebrow>
          <h2
            className="section"
            style={{
              fontSize: "clamp(40px, 5vw, 64px)",
              marginTop: 18,
              fontFamily: "var(--serif)",
              fontWeight: 400,
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
            }}
          >
            A network of people who&apos;ve been{" "}
            <span style={{ fontStyle: "italic" }}>asked</span>, for the people
            who didn&apos;t know who to ask.
          </h2>
          <p className="lede" style={{ marginTop: 24 }}>
            The Muslim Tech Collaborative is a community of students, alumni,
            and working professionals across technology — software, design,
            product, data, hardware, and the startups orbiting them. We span
            dozens of universities and the companies our alumni went on to
            build careers inside.
          </p>
          <p className="lede" style={{ marginTop: 14 }}>
            MTC exists on a simple premise: the most useful question in any
            career is{" "}
            <em>&ldquo;do you know someone who&apos;s done this?&rdquo;</em> —
            and most students don&apos;t have a good answer. Wasl —{" "}
            <span style={{ fontFamily: "var(--serif)", fontStyle: "italic" }}>
              وَصل
            </span>
            , Arabic for <em>connection</em> — is how we make that question
            answerable.
          </p>
        </Reveal>

        <Reveal delay={2}>
          <div className="col" style={{ gap: 16 }}>
            <div className="card">
              <div className="eyebrow">Established</div>
              <div
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: 56,
                  lineHeight: 1,
                  marginTop: 14,
                  letterSpacing: "-0.02em",
                }}
              >
                2018
              </div>
              <div style={{ fontSize: 13, color: "var(--ink-2)", marginTop: 8 }}>
                Started by four students at one school.
              </div>
            </div>
            <div className="card">
              <div className="eyebrow">Alumni network</div>
              <div
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: 56,
                  lineHeight: 1,
                  marginTop: 14,
                  letterSpacing: "-0.02em",
                }}
              >
                312
              </div>
              <div style={{ fontSize: 13, color: "var(--ink-2)", marginTop: 8 }}>
                Working professionals across 47 universities.
              </div>
            </div>
            <div className="card accent">
              <div
                style={{
                  fontFamily: "var(--mono)",
                  fontSize: 10.5,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  opacity: 0.7,
                }}
              >
                What we do
              </div>
              <div
                style={{
                  fontFamily: "var(--serif)",
                  fontStyle: "italic",
                  fontSize: 22,
                  lineHeight: 1.35,
                  marginTop: 14,
                }}
              >
                Connect MTC students with alumni who&apos;ve already answered
                the question they&apos;re about to ask.
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

// ─── Ask form ───
function AskForm({ onSubmit }: { onSubmit: () => void }) {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({
    name: "Maryam Hassan",
    year: "Junior",
    fields: ["UX / Design"],
    topics: ["Portfolio"],
    contact: "Email",
    detail:
      "I'm a junior pivoting from CS into design. I have a few course projects but no real portfolio yet, and I'm targeting Summer '26 design internships. Would love a 30-min call to figure out what's worth showing and what's not.",
  });
  const tot = 4;

  const toggle = (key: "fields" | "topics", val: string) =>
    setData((d) => ({
      ...d,
      [key]: d[key].includes(val)
        ? d[key].filter((v) => v !== val)
        : [...d[key], val],
    }));

  return (
    <div className="screen narrow">
      <div className="stepper">
        {["About you", "Field", "Help", "Wrap"].map((label, i) => {
          const n = i + 1;
          const cls = n === step ? "on" : n < step ? "done" : "";
          return (
            <div key={n} className={`step ${cls}`}>
              <span className="dot">{n < step ? "✓" : n}</span>
              <span>{label}</span>
            </div>
          );
        })}
      </div>

      <div className="spacer-lg" />

      <div className="card paper" style={{ padding: 32 }}>
        {step === 1 && (
          <div className="col" style={{ gap: 22 }}>
            <div className="field">
              <label>Your name</label>
              <input
                className="input"
                value={data.name}
                onChange={(e) => setData({ ...data, name: e.target.value })}
              />
            </div>
            <div className="field">
              <label>Year</label>
              <div className="chips">
                {YEARS.map((y) => (
                  <button
                    key={y}
                    className={`chip ${data.year === y ? "on" : ""}`}
                    onClick={() => setData({ ...data, year: y })}
                  >
                    {y}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
        {step === 2 && (
          <div className="col" style={{ gap: 22 }}>
            <div className="field">
              <label>Career interests · pick any</label>
              <div className="chips">
                {CAREER_INTERESTS.map((f) => (
                  <button
                    key={f}
                    className={`chip ${data.fields.includes(f) ? "on" : ""}`}
                    onClick={() => toggle("fields", f)}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
        {step === 3 && (
          <div className="col" style={{ gap: 22 }}>
            <div className="field">
              <label>What do you need help with?</label>
              <div className="chips">
                {HELP_TOPICS.map((t) => (
                  <button
                    key={t}
                    className={`chip ${data.topics.includes(t) ? "on" : ""}`}
                    onClick={() => toggle("topics", t)}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <div className="field">
              <label>Tell the matcher a bit more</label>
              <textarea
                className="textarea"
                value={data.detail}
                onChange={(e) => setData({ ...data, detail: e.target.value })}
              />
            </div>
          </div>
        )}
        {step === 4 && (
          <div className="col" style={{ gap: 22 }}>
            <div className="field">
              <label>Preferred way to connect</label>
              <div className="chips">
                {CONTACT_PREF.map((c) => (
                  <button
                    key={c}
                    className={`chip ${data.contact === c ? "on" : ""}`}
                    onClick={() => setData({ ...data, contact: c })}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
            <hr className="hr" />
            <div className="col" style={{ gap: 10 }}>
              <div className="eyebrow">Review</div>
              <div
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: 26,
                  lineHeight: 1.2,
                }}
              >
                {data.name}, {data.year.toLowerCase()}, interested in{" "}
                <em>{data.fields.join(", ").toLowerCase()}</em>, needs help with{" "}
                <em>{data.topics.join(", ").toLowerCase()}</em>.
              </div>
              <div style={{ color: "var(--ink-2)", fontSize: 14 }}>
                Best reached over {data.contact.toLowerCase()}.
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="spacer-lg" />
      <div className="row" style={{ justifyContent: "space-between" }}>
        <Btn variant="ghost" onClick={() => setStep(Math.max(1, step - 1))}>
          ← Back
        </Btn>
        {step < tot ? (
          <Btn variant="primary" arr onClick={() => setStep(step + 1)}>
            Continue
          </Btn>
        ) : (
          <Btn variant="accent" arr onClick={onSubmit}>
            Submit request
          </Btn>
        )}
      </div>
    </div>
  );
}

// ─── Wait ───
function WaitSection() {
  return (
    <div className="section">
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 80,
          alignItems: "center",
        }}
      >
        <Reveal>
          <Eyebrow>03 · Matching</Eyebrow>
          <h2
            className="section"
            style={{
              fontSize: "clamp(40px, 5vw, 64px)",
              marginTop: 18,
              fontFamily: "var(--serif)",
              fontWeight: 400,
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
            }}
          >
            A small team reads{" "}
            <span style={{ fontStyle: "italic" }}>every</span> request by hand.
          </h2>
          <p className="lede" style={{ marginTop: 22 }}>
            We don&apos;t auto-match. Three students on the matching team read
            your ask, scan the alumni database, and pick the three people most
            likely to give you a useful hour. You&apos;ll hear back within 1–2
            days.
          </p>
        </Reveal>

        <Reveal delay={2}>
          <div style={{ textAlign: "right" }}>
            <div
              style={{
                fontFamily: "var(--mono)",
                fontSize: 11,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                opacity: 0.6,
              }}
            >
              Avg. turnaround
            </div>
            <div
              className="giant-num"
              style={{ color: "rgba(244,240,230,0.95)" }}
            >
              1.6<span className="frac"> days</span>
            </div>
            <div
              style={{
                fontFamily: "var(--mono)",
                fontSize: 11,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                opacity: 0.5,
                marginTop: 12,
              }}
            >
              Down from 4.1 last term
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

// ─── Match results ───
function MatchResults({ onOpen }: { onOpen: () => void }) {
  return (
    <div className="screen">
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          gap: 40,
        }}
      >
        <div>
          <Eyebrow>Request #2847 · Matched 6 hr ago</Eyebrow>
          <h1 className="display" style={{ fontSize: 56 }}>
            Three alumni <span className="it">said yes.</span>
          </h1>
          <p className="lede">
            Hand-picked by the matching team based on your interest in UX, your
            year, and what you wrote in your request. Reach out to one — or all
            three — and we&apos;ll handle the intro.
          </p>
        </div>
        <div
          className="col"
          style={{ alignItems: "flex-end", gap: 8, minWidth: 200 }}
        >
          <Tag variant="dot accent">Active match</Tag>
          <div
            style={{
              fontFamily: "var(--mono)",
              fontSize: 11,
              color: "var(--ink-3)",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            Expires in 14 days
          </div>
        </div>
      </div>

      <div className="spacer-lg" />

      <div className="match-grid">
        {ALUMNI.slice(0, 3).map((a) => (
          <button key={a.id} className="match-card" onClick={onOpen}>
            <div className="head">
              <Avatar name={a.name} color={a.color} />
              <div>
                <h3 className="name">{a.name}</h3>
                <div className="role">{a.role}</div>
              </div>
            </div>
            <div className="row" style={{ gap: 6 }}>
              {a.topics.slice(0, 3).map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
            <p className="blurb">{a.blurb}</p>
            <div className="foot">
              <span className="fit">Fit · {a.fit}%</span>
              <span className="arrow">→</span>
            </div>
          </button>
        ))}
      </div>

      <div className="spacer-lg" />

      <div className="card" style={{ background: "var(--bg-2)", borderStyle: "dashed" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 20,
          }}
        >
          <div>
            <h3
              style={{
                fontFamily: "var(--serif)",
                fontSize: 22,
                margin: 0,
                fontWeight: 400,
              }}
            >
              Not quite right?
            </h3>
            <div
              style={{
                fontSize: 13.5,
                color: "var(--ink-2)",
                marginTop: 4,
              }}
            >
              Send the matching team a note — they&apos;ll re-run with new
              constraints.
            </div>
          </div>
          <Btn variant="ghost">Request re-match</Btn>
        </div>
      </div>
    </div>
  );
}

// ─── Alumni profile ───
function AlumProfile({
  alum,
  onMessage,
  onBack,
}: {
  alum: Alum;
  onMessage: () => void;
  onBack: () => void;
}) {
  return (
    <div className="screen">
      <button
        className="btn ghost sm"
        onClick={onBack}
        style={{ marginBottom: 28 }}
      >
        ← All matches
      </button>

      <div className="profile">
        <div>
          <div className="hero">
            <Avatar name={alum.name} color={alum.color} size="lg" />
            <div>
              <Eyebrow>
                {alum.grad} · {alum.field}
              </Eyebrow>
              <h1 className="name" style={{ marginTop: 10 }}>
                {alum.name.split(" ")[0]}{" "}
                <span className="it">{alum.name.split(" ")[1]}</span>
              </h1>
              <div
                style={{
                  fontSize: 16,
                  color: "var(--ink-2)",
                  marginTop: 8,
                }}
              >
                {alum.role}
              </div>
            </div>
          </div>

          <div className="row" style={{ gap: 8 }}>
            {alum.topics.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>

          <div className="quote">&ldquo;{alum.quote}&rdquo;</div>

          <div className="body">
            <p>{alum.blurb}</p>
            <p>
              Outside of mentoring, {alum.name.split(" ")[0]} runs a small
              reading group on the philosophy of work — open to MTC students
              whenever there&apos;s room. They prefer messages with a specific
              question over open-ended &ldquo;can we chat?&rdquo; intros.
            </p>
            <p>
              Their best advice has come from being told no early — and
              they&apos;re explicit that mentorship is about asking better
              questions, not finding shortcuts.
            </p>
          </div>

          <div className="spacer-lg" />
          <div className="row">
            <Btn variant="primary" arr onClick={onMessage}>
              Request intro
            </Btn>
            <Btn variant="ghost">Save for later</Btn>
          </div>
        </div>

        <aside>
          <div className="card paper">
            <div className="eyebrow" style={{ marginBottom: 14 }}>
              The details
            </div>
            <div className="kv">
              <div className="item">
                <span className="k">Field</span>
                <span className="v">{alum.field}</span>
              </div>
              <div className="item">
                <span className="k">Class of</span>
                <span className="v">
                  {alum.grad.split("'")[1]
                    ? `20${alum.grad.split("'")[1]}`
                    : alum.grad}
                </span>
              </div>
              <div className="item">
                <span className="k">Location</span>
                <span className="v">{alum.location}</span>
              </div>
              <div className="item">
                <span className="k">Availability</span>
                <span className="v">{alum.availability}</span>
              </div>
              <div className="item">
                <span className="k">Mentees · YTD</span>
                <span className="v">7</span>
              </div>
              <div className="item">
                <span className="k">Response time</span>
                <span className="v">~ 2 days</span>
              </div>
            </div>
          </div>

          <div className="spacer" />

          <div className="card accent">
            <div
              style={{
                fontFamily: "var(--mono)",
                fontSize: 10.5,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                opacity: 0.7,
              }}
            >
              Fit score
            </div>
            <div
              style={{
                fontFamily: "var(--serif)",
                fontSize: 64,
                lineHeight: 1,
                marginTop: 10,
                letterSpacing: "-0.02em",
              }}
            >
              {alum.fit}
              <span style={{ fontSize: 28, opacity: 0.6 }}>/100</span>
            </div>
            <div
              style={{
                fontSize: 13,
                marginTop: 10,
                opacity: 0.85,
                lineHeight: 1.5,
              }}
            >
              Field match · topic overlap · availability window · response
              history.
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

// ─── Messaging ───
function StudentMessages() {
  const [active, setActive] = useState(0);
  const [input, setInput] = useState("");
  const threads = [
    {
      name: "Yusuf Rahman",
      color: 1,
      preview: "Sure, send me a draft and I'll mark it up by Friday.",
      when: "2h",
    },
    {
      name: "Amina Khalil",
      color: 2,
      preview: "Loved your concept work — let's set up a 30 min Zoom.",
      when: "1d",
    },
    {
      name: "Hamza Idris",
      color: 3,
      preview: "Reading your PM essay now. A few thoughts incoming.",
      when: "3d",
    },
  ];
  const t = threads[active];

  return (
    <div className="screen">
      <Eyebrow>Inbox · 3 active threads</Eyebrow>
      <h2 className="section" style={{ marginTop: 14, fontSize: 40 }}>
        Messages
      </h2>
      <div className="spacer-lg" />

      <div className="msg-shell">
        <div className="thread-list">
          {threads.map((th, i) => (
            <button
              key={i}
              className={`thread-item ${i === active ? "on" : ""}`}
              onClick={() => setActive(i)}
            >
              <Avatar name={th.name} color={th.color} size="sm" />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                  }}
                >
                  <span className="name">{th.name}</span>
                  <span className="when">{th.when}</span>
                </div>
                <div className="preview">{th.preview}</div>
              </div>
            </button>
          ))}
        </div>
        <div className="msg-pane">
          <div className="msg-head">
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <Avatar name={t.name} color={t.color} size="sm" />
              <div>
                <div style={{ fontWeight: 500, fontSize: 14 }}>{t.name}</div>
                <div
                  style={{
                    fontSize: 11.5,
                    color: "var(--ink-3)",
                    fontFamily: "var(--mono)",
                    letterSpacing: "0.04em",
                  }}
                >
                  Stripe · Senior SWE · MTC &apos;19
                </div>
              </div>
            </div>
            <div className="row">
              <Tag variant="dot accent">Active mentor</Tag>
            </div>
          </div>
          <div className="msg-body">
            <div className="intro-card">
              <div className="lbl">Auto intro · from the Wasl team</div>
              Hi {t.name.split(" ")[0]}, meet Maryam — junior interested in UX
              &amp; SWE internships. She&apos;s asked specifically about resume
              review and interview prep. Take it from here, and reply-all if
              you want us to schedule a follow-up.
            </div>
            <div className="bubble them">
              Hey Maryam — happy to help. Could you send the latest resume and
              the 2–3 companies you&apos;re targeting? I&apos;ll prep mock
              questions matched to their style.
              <div className="meta">Yusuf · 2h ago</div>
            </div>
            <div className="bubble me">
              Thanks so much! Attaching the resume now. Targeting Stripe,
              Linear, and a long-shot at Figma&apos;s design-eng track.
              <div className="meta">You · 1h ago</div>
            </div>
            <div className="bubble them">
              Got it. Stripe&apos;s loop is the most structured — let&apos;s
              drill on system design and behavioral first. Sending you the
              question bank I used in 2023.
              <div className="meta">Yusuf · just now</div>
            </div>
          </div>
          <div className="msg-input">
            <input
              className="input"
              placeholder="Write a message…"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <Btn variant="primary" size="sm" onClick={() => setInput("")}>
              Send
            </Btn>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Alumni requests ───
function AlumniRequests({ onOpenProfile }: { onOpenProfile: () => void }) {
  const reqs = [
    {
      id: 1,
      name: "Maryam Hassan",
      year: "Junior · UX/SWE",
      color: 2,
      ask: "Targeting Summer '26 design internships, pivoting from CS. Portfolio review + advice on what to show.",
      topics: ["Portfolio", "Internship search"],
      when: "2 hr ago",
      state: "new",
    },
    {
      id: 2,
      name: "Omar Tahir",
      year: "Senior · Software",
      color: 3,
      ask: "Got a Stripe onsite Tuesday. Looking for a 30-min systems-design mock with someone who's been through the loop.",
      topics: ["Interview prep"],
      when: "Yesterday",
      state: "new",
    },
    {
      id: 3,
      name: "Layla Hossain",
      year: "Sophomore · Product",
      color: 4,
      ask: "Trying to decide between PM internship at a startup vs. APM at big co. Would love a frank conversation.",
      topics: ["Career path"],
      when: "3 days ago",
      state: "pending",
    },
  ];

  return (
    <div className="screen">
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          gap: 40,
        }}
      >
        <div>
          <Eyebrow>Inbound · 2 new requests</Eyebrow>
          <h1 className="display" style={{ fontSize: 56 }}>
            People are <span className="it">asking.</span>
          </h1>
          <p className="lede">
            The matching team flagged these for you based on your topics and
            availability. Accept what you have time for, pass on what you
            don&apos;t.
          </p>
        </div>
        <div className="row" style={{ alignItems: "center" }}>
          <Tag variant="dot accent">Status · accepting</Tag>
          <Btn variant="ghost" size="sm">
            Pause matches
          </Btn>
        </div>
      </div>

      <div className="spacer-lg" />

      <div className="requests-list">
        {reqs.map((r) => (
          <div key={r.id} className="req-card">
            <div className="who-blk">
              <Avatar name={r.name} color={r.color} />
              <div>
                <div className="nm">{r.name}</div>
                <div className="mt">
                  {r.year.toUpperCase()} · {r.when.toUpperCase()}
                </div>
              </div>
            </div>
            <div>
              <div className="row" style={{ gap: 6, marginBottom: 10 }}>
                {r.topics.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
                {r.state === "new" && <Tag variant="pop dot">New</Tag>}
              </div>
              <div className="ask">&ldquo;{r.ask}&rdquo;</div>
            </div>
            <div className="col" style={{ gap: 8 }}>
              <Btn variant="primary" size="sm" arr onClick={onOpenProfile}>
                Accept
              </Btn>
              <Btn variant="ghost" size="sm">
                Pass
              </Btn>
            </div>
          </div>
        ))}
      </div>

      <div className="spacer-lg" />

      <div className="three">
        <div className="card">
          <div className="eyebrow">This year</div>
          <div
            style={{
              fontFamily: "var(--serif)",
              fontSize: 56,
              lineHeight: 1,
              marginTop: 14,
              letterSpacing: "-0.02em",
            }}
          >
            7
          </div>
          <div
            style={{
              fontSize: 13,
              color: "var(--ink-2)",
              marginTop: 8,
            }}
          >
            Mentees you&apos;ve helped
          </div>
        </div>
        <div className="card">
          <div className="eyebrow">Response time</div>
          <div
            style={{
              fontFamily: "var(--serif)",
              fontSize: 56,
              lineHeight: 1,
              marginTop: 14,
              letterSpacing: "-0.02em",
            }}
          >
            1.8
            <span style={{ fontSize: 22, color: "var(--ink-3)" }}> days</span>
          </div>
          <div
            style={{
              fontSize: 13,
              color: "var(--ink-2)",
              marginTop: 8,
            }}
          >
            Avg. across active threads
          </div>
        </div>
        <div className="card accent">
          <div
            style={{
              fontFamily: "var(--mono)",
              fontSize: 10.5,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              opacity: 0.7,
            }}
          >
            Quote of the week
          </div>
          <div
            style={{
              fontFamily: "var(--serif)",
              fontStyle: "italic",
              fontSize: 22,
              lineHeight: 1.3,
              marginTop: 14,
            }}
          >
            &ldquo;Yusuf&apos;s mock interview was the single most useful hour
            of my recruiting season.&rdquo;
          </div>
          <div
            style={{
              fontFamily: "var(--mono)",
              fontSize: 11,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              opacity: 0.7,
              marginTop: 16,
            }}
          >
            — Anonymous mentee · Class of &apos;27
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Admin dashboard ───
function AdminDashboard() {
  const [selected, setSelected] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const [matched, setMatched] = useState<Record<string, string>>({});

  const queue = [
    {
      id: "2847",
      name: "Maryam Hassan",
      year: "Junior · CS→Design",
      color: 2,
      ask: "Pivot from CS to design. Portfolio review + internship advice for Summer '26.",
      topics: ["Portfolio", "Internship search"],
      waiting: "6h",
      priority: "high",
    },
    {
      id: "2846",
      name: "Omar Tahir",
      year: "Senior · Software",
      color: 3,
      ask: "Stripe onsite Tuesday — systems design mock interview.",
      topics: ["Interview prep"],
      waiting: "1d",
      priority: "high",
    },
    {
      id: "2845",
      name: "Layla Hossain",
      year: "Sophomore · Product",
      color: 4,
      ask: "PM internship vs APM big co — career path conversation.",
      topics: ["Career path"],
      waiting: "2d",
      priority: "med",
    },
    {
      id: "2844",
      name: "Bilal Khan",
      year: "Freshman · Data",
      color: 5,
      ask: "Coursework recommendations to start building toward DS roles.",
      topics: ["Career path"],
      waiting: "3d",
      priority: "low",
    },
    {
      id: "2843",
      name: "Nadia Ali",
      year: "Grad · Economics",
      color: 6,
      ask: "Negotiation advice on first full-time econ consulting offer.",
      topics: ["Negotiation"],
      waiting: "3d",
      priority: "med",
    },
  ];

  const cands = [
    {
      name: "Amina Khalil",
      role: "PD · Linear",
      color: 2,
      score: 94,
      why: "Designer at Linear, MTC '21. Has reviewed 4 student portfolios this year. Strong topic + field overlap.",
    },
    {
      name: "Salma Younis",
      role: "DS · Spotify",
      color: 6,
      score: 76,
      why: "Recent grad (MTC '22), remembers recruiting grind. Less design-specific but a sharp resume reviewer.",
    },
    {
      name: "Hamza Idris",
      role: "PM · Notion",
      color: 3,
      score: 71,
      why: "Cross-functional with design. Good for if Maryam wants the PM-adjacent perspective on portfolios.",
    },
  ];

  const current = queue[selected];

  const sendMatch = () => {
    if (chosen === null) return;
    setMatched({ ...matched, [current.id]: cands[chosen].name });
    setChosen(null);
  };

  return (
    <div className="screen" style={{ maxWidth: 1320 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          gap: 40,
        }}
      >
        <div>
          <Eyebrow>Matching console · week 14</Eyebrow>
          <h1 className="display" style={{ fontSize: 52 }}>
            Sunday <span className="it">queue.</span>
          </h1>
        </div>
        <div className="row">
          <Btn variant="ghost" size="sm">
            Export CSV
          </Btn>
          <Btn variant="primary" size="sm">
            Run auto-suggest
          </Btn>
        </div>
      </div>

      <div className="spacer-lg" />

      <div className="stats">
        <div className="stat">
          <div className="lbl">Open requests</div>
          <div className="val">17</div>
          <div className="delta">+4 this week</div>
        </div>
        <div className="stat">
          <div className="lbl">Avg. match time</div>
          <div className="val">
            1.6
            <span
              style={{
                fontSize: 18,
                color: "var(--ink-3)",
                fontFamily: "var(--mono)",
              }}
            >
              {" "}
              days
            </span>
          </div>
          <div className="delta">−0.4 vs last week</div>
        </div>
        <div className="stat">
          <div className="lbl">Alumni accepting</div>
          <div className="val">218</div>
          <div className="delta">of 312 total</div>
        </div>
        <div className="stat">
          <div className="lbl">Mentee NPS</div>
          <div className="val">68</div>
          <div className="delta">+9 vs last month</div>
        </div>
      </div>

      <div className="spacer-lg" />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.4fr 1fr",
          gap: 22,
          alignItems: "flex-start",
        }}
      >
        <div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 14,
            }}
          >
            <h2 className="section" style={{ fontSize: 24 }}>
              Awaiting match
            </h2>
            <div className="row" style={{ gap: 6 }}>
              <Tag variant="dot pop">High · 2</Tag>
              <Tag variant="dot warn">Med · 2</Tag>
              <Tag variant="dot">Low · 1</Tag>
            </div>
          </div>
          <div className="queue">
            <div className="queue-head">
              <div>Student</div>
              <div>Ask</div>
              <div>Topics</div>
              <div>Waiting</div>
              <div>Action</div>
            </div>
            {queue.map((q, i) => {
              const rowStyle: CSSProperties = {
                background: i === selected ? "var(--bg-2)" : "transparent",
                cursor: "pointer",
              };
              return (
                <div
                  key={q.id}
                  className="queue-row"
                  style={rowStyle}
                  onClick={() => {
                    setSelected(i);
                    setChosen(null);
                  }}
                >
                  <div className="who">
                    <Avatar name={q.name} color={q.color} size="sm" />
                    <div>
                      <div className="name">{q.name}</div>
                      <div className="meta">
                        #{q.id} · {q.year}
                      </div>
                    </div>
                  </div>
                  <div className="ask">{q.ask}</div>
                  <div className="row" style={{ gap: 4 }}>
                    {q.topics.slice(0, 1).map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--mono)",
                      fontSize: 12,
                      color:
                        q.priority === "high" ? "var(--pop)" : "var(--ink-2)",
                    }}
                  >
                    {q.waiting}
                  </div>
                  <div>
                    {matched[q.id] ? (
                      <Tag variant="accent dot">Sent</Tag>
                    ) : (
                      <Btn variant="ghost" size="sm">
                        {i === selected ? "Selected" : "Match →"}
                      </Btn>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div>
          <h2 className="section" style={{ fontSize: 24, marginBottom: 14 }}>
            Suggested matches
          </h2>
          <div className="match-modal">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
              }}
            >
              <div>
                <div className="eyebrow">Request #{current.id}</div>
                <h3>{current.name}</h3>
                <div
                  style={{
                    fontSize: 13,
                    color: "var(--ink-2)",
                    maxWidth: 360,
                  }}
                >
                  {current.ask}
                </div>
              </div>
              <Tag variant="dot">3 candidates</Tag>
            </div>

            <div className="candidate-grid">
              {cands.map((c, i) => (
                <button
                  key={i}
                  className={`candidate ${chosen === i ? "on" : ""}`}
                  onClick={() => setChosen(i)}
                >
                  <div className="top">
                    <Avatar name={c.name} color={c.color} size="sm" />
                    <div>
                      <div className="nm">{c.name}</div>
                      <div className="rl">{c.role}</div>
                    </div>
                  </div>
                  <div className="score" style={{ marginTop: 10 }}>
                    Fit · {c.score}%
                  </div>
                  <div className="why">{c.why}</div>
                </button>
              ))}
            </div>

            <div className="spacer" />

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                paddingTop: 14,
                borderTop: "1px solid var(--line)",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--mono)",
                  fontSize: 11,
                  color: "var(--ink-3)",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                }}
              >
                {chosen !== null
                  ? `Will email ${cands[chosen].name.split(" ")[0]} + ${
                      current.name.split(" ")[0]
                    }`
                  : "Pick a candidate to draft the intro"}
              </div>
              <div className="row">
                <Btn variant="ghost" size="sm">
                  Add note
                </Btn>
                <Btn
                  variant={chosen !== null ? "accent" : "ghost"}
                  size="sm"
                  arr
                  onClick={sendMatch}
                >
                  Send intro
                </Btn>
              </div>
            </div>
          </div>

          <div className="spacer" />

          <div className="card paper">
            <div className="eyebrow" style={{ marginBottom: 14 }}>
              Auto-draft intro · preview
            </div>
            <div
              style={{
                fontFamily: "var(--serif)",
                fontSize: 17,
                lineHeight: 1.5,
                color: "var(--ink)",
              }}
            >
              &ldquo;Hi{" "}
              {chosen !== null ? cands[chosen].name.split(" ")[0] : "—"}, meet{" "}
              {current.name.split(" ")[0]}. They&apos;re a{" "}
              {current.year.toLowerCase()} looking for help with{" "}
              {current.topics.join(" & ").toLowerCase()}.{" "}
              {current.name.split(" ")[0]}&apos;s ask is below — take it from
              here.&rdquo;
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Root ───
export default function Wasl() {
  const [active, setActive] = useState<SectionId>("hero");
  const [toast, setToast] = useState("");

  useEffect(() => {
    applyPalette("midnight");
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    SECTIONS.forEach((s) => {
      const el = document.getElementById(`sec-${s.id}`);
      if (!el) return;
      const io = new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting) setActive(s.id);
        },
        { threshold: 0, rootMargin: "-40% 0px -50% 0px" },
      );
      io.observe(el);
      observers.push(io);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2600);
  };

  const jump = (id: SectionId) => {
    const el = document.getElementById(`sec-${id}`);
    if (el) window.scrollTo({ top: el.offsetTop - 60, behavior: "smooth" });
  };

  return (
    <div className="app">
      <BackgroundCanvas />
      <ParallaxArabic />

      <ScrollRail active={active} onJump={jump} />

      <main className="canvas">
        <section id="sec-hero">
          <HeroSection onJump={jump} />
        </section>

        <div className="section-rule">
          <span className="marker">01 · About MTC</span>
        </div>

        <section id="sec-about">
          <AboutSection />
        </section>

        <div className="section-rule">
          <span className="marker">02 · Tell us what you need</span>
        </div>

        <section id="sec-ask">
          <div className="section tight">
            <Reveal>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 60,
                  alignItems: "flex-end",
                  marginBottom: 32,
                }}
              >
                <div>
                  <Eyebrow>Form · 4 short steps</Eyebrow>
                  <h2
                    className="section"
                    style={{
                      fontFamily: "var(--serif)",
                      fontWeight: 400,
                      fontSize: "clamp(40px, 5vw, 60px)",
                      letterSpacing: "-0.02em",
                      lineHeight: 1.05,
                      marginTop: 18,
                    }}
                  >
                    What do you need{" "}
                    <span style={{ fontStyle: "italic" }}>to know?</span>
                  </h2>
                </div>
                <p className="lede" style={{ fontSize: 18 }}>
                  The more specific the ask, the better the match. We share
                  your full request only with the alumni who agree to help.
                </p>
              </div>
            </Reveal>
            <Reveal delay={2}>
              <AskForm
                onSubmit={() => {
                  showToast("Request submitted · matching in progress");
                  jump("wait");
                }}
              />
            </Reveal>
          </div>
        </section>

        <section id="sec-wait" className="section-band dark">
          <WaitSection />
        </section>

        <div className="section-rule">
          <span className="marker">04 · Your three matches</span>
        </div>

        <section id="sec-matches">
          <div className="section">
            <Reveal>
              <MatchResults onOpen={() => jump("profile")} />
            </Reveal>
          </div>
        </section>

        <div className="section-rule">
          <span className="marker">05 · One mentor, up close</span>
        </div>

        <section id="sec-profile">
          <div className="section">
            <Reveal>
              <AlumProfile
                alum={ALUMNI[1]}
                onMessage={() => jump("messages")}
                onBack={() => jump("matches")}
              />
            </Reveal>
          </div>
        </section>

        <div className="section-rule">
          <span className="marker">06 · The handoff</span>
        </div>

        <section id="sec-messages">
          <div className="section">
            <Reveal>
              <StudentMessages />
            </Reveal>
          </div>
        </section>

        <section id="sec-alumni" className="section-band accent">
          <div className="section wide">
            <Reveal>
              <Eyebrow>07 · The other side</Eyebrow>
              <h2
                className="section"
                style={{
                  fontSize: "clamp(40px, 5vw, 64px)",
                  fontFamily: "var(--serif)",
                  fontWeight: 400,
                  lineHeight: 1.05,
                  letterSpacing: "-0.02em",
                  marginTop: 18,
                  color: "var(--ink)",
                }}
              >
                Pay back the{" "}
                <span style={{ fontStyle: "italic", color: "var(--accent)" }}>
                  fifteen minutes
                </span>{" "}
                someone once gave you.
              </h2>
              <p
                className="lede"
                style={{
                  color: "var(--ink-2)",
                  maxWidth: 720,
                  marginTop: 22,
                }}
              >
                Sign up once, tell us what you&apos;re good at and when
                you&apos;re free, and the matching team will route students to
                you — at a pace you set.
              </p>
            </Reveal>

            <div style={{ marginTop: 60 }}>
              <Reveal delay={2}>
                <AlumniRequests
                  onOpenProfile={() =>
                    showToast("Accepted — intro email sent to Maryam.")
                  }
                />
              </Reveal>
            </div>
          </div>
        </section>

        <div className="section-rule">
          <span className="marker">08 · Behind the curtain</span>
        </div>

        <section id="sec-admin">
          <div className="section wide">
            <Reveal>
              <AdminDashboard />
            </Reveal>
          </div>
        </section>

        <footer
          style={{
            borderTop: "1px solid var(--line)",
            padding: "60px 48px",
            maxWidth: 1240,
            margin: "0 auto",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            flexWrap: "wrap",
            gap: 24,
          }}
        >
          <div>
            <Wordmark />
            <div
              style={{
                fontFamily: "var(--mono)",
                fontSize: 11,
                color: "var(--ink-3)",
                marginTop: 18,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                lineHeight: 1.7,
              }}
            >
              MTC · Muslim Tech Collaborative
              <br />
              Prototype v0.4 · Wasl — وَصل
            </div>
          </div>
          <div
            style={{
              fontFamily: "var(--serif)",
              fontStyle: "italic",
              fontSize: 28,
              lineHeight: 1.2,
              maxWidth: 360,
              textWrap: "balance",
            }}
          >
            &ldquo;Connection — the act of joining, the thread between two
            points.&rdquo;
          </div>
        </footer>

        <Toast msg={toast} />
      </main>
    </div>
  );
}
