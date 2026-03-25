import { useState, useEffect, useRef } from "react";

const pillars = [
  {
    id: "01",
    title: "AI-Powered Services",
    subtitle: "Sell intelligence, not time",
    income: "$3K–$25K/mo",
    tag: "LOW BARRIER",
    color: "#C9A84C",
    items: [
      "Claude Code agency — build apps for SMBs",
      "AI content pipelines for brands & creators",
      "Prompt engineering & workflow consulting",
      "AI-assisted copywriting & SEO services",
    ],
    action: "Start with 1 client. Productize. Scale.",
  },
  {
    id: "02",
    title: "SaaS & Micro-Tools",
    subtitle: "Build once, sell forever",
    income: "$1K–$50K MRR",
    tag: "HIGH LEVERAGE",
    color: "#E8C87A",
    items: [
      "Vertical AI tools for niche industries",
      "Chrome extensions powered by Claude API",
      "Internal automation tools sold as SaaS",
      "White-label AI dashboards for agencies",
    ],
    action: "Solve a painful niche problem. Charge monthly.",
  },
  {
    id: "03",
    title: "Creator & Content",
    subtitle: "Compound attention into cash",
    income: "$500–$10K/mo",
    tag: "COMPOUNDING",
    color: "#D4AF6B",
    items: [
      "AI dev content on X/YouTube (build in public)",
      "Newsletters covering AI tools & workflows",
      "Digital courses on Claude Code, agents, MCP",
      "Paid communities for AI builders",
    ],
    action: "Document your learning. Monetize the audience.",
  },
  {
    id: "04",
    title: "Automation & Agents",
    subtitle: "Deploy AI workers 24/7",
    income: "$2K–$20K/project",
    tag: "FRONTIER",
    color: "#BF9A45",
    items: [
      "AI agents for lead gen, outreach, research",
      "Custom MCP integrations for enterprises",
      "n8n/Make + Claude workflow builds",
      "Agentic pipelines replacing manual ops",
    ],
    action: "Find repetitive work. Automate it. Invoice it.",
  },
];

const timeline = [
  { phase: "Days 1–30", label: "Foundation", desc: "Pick your lane. Set up Claude Code + tools. Land first paid project or client.", icon: "◈" },
  { phase: "Days 31–60", label: "Revenue", desc: "Deliver results. Collect testimonials. Raise prices. Systemize delivery.", icon: "◆" },
  { phase: "Days 61–90", label: "Scale", desc: "Launch productized offer or SaaS. Start content. Build an audience asset.", icon: "◉" },
  { phase: "Month 4–6", label: "Leverage", desc: "Add a second income stream. Hire or automate delivery. Hit $5K+/mo.", icon: "✦" },
  { phase: "Month 7–12", label: "Compound", desc: "Stack streams. Raise rates. Build in public. Potential $10K–$30K/mo.", icon: "⬡" },
];

const principles = [
  { num: "I", text: "Sell outcomes, not AI hype" },
  { num: "II", text: "Niche down brutally early" },
  { num: "III", text: "Ship fast, iterate faster" },
  { num: "IV", text: "Build in public — attention is leverage" },
  { num: "V", text: "Every manual task is an untapped product" },
  { num: "VI", text: "Recurring revenue > one-time fees, always" },
];

export default function Blueprint() {
  const [activePillar, setActivePillar] = useState(0);
  const [visible, setVisible] = useState(false);
  const [ticker, setTicker] = useState(0);

  useEffect(() => {
    setTimeout(() => setVisible(true), 100);
    const interval = setInterval(() => setTicker(t => t + 1), 2800);
    return () => clearInterval(interval);
  }, []);

  const tickerItems = ["CLAUDE CODE", "AI AGENTS", "SAAS", "MCP SERVERS", "AUTOMATION", "CREATOR ECONOMY", "RECURRING REVENUE"];
  const currentTicker = tickerItems[ticker % tickerItems.length];

  return (
    <div style={{
      background: "#080808",
      minHeight: "100vh",
      color: "#F0E6CC",
      fontFamily: "'Georgia', 'Times New Roman', serif",
      overflowX: "hidden",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Space+Mono:wght@400;700&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .hero-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(52px, 8vw, 120px);
          font-weight: 900;
          line-height: 0.92;
          letter-spacing: -2px;
          color: #F0E6CC;
        }

        .gold { color: #C9A84C; }
        .gold-stroke {
          -webkit-text-stroke: 1px #C9A84C;
          color: transparent;
        }

        .mono { font-family: 'Space Mono', monospace; }

        .pillar-card {
          cursor: pointer;
          border: 1px solid rgba(201,168,76,0.15);
          background: rgba(201,168,76,0.03);
          transition: all 0.3s ease;
          padding: 28px 24px;
        }
        .pillar-card:hover, .pillar-card.active {
          border-color: rgba(201,168,76,0.6);
          background: rgba(201,168,76,0.07);
        }

        .timeline-dot {
          width: 44px; height: 44px;
          border: 1px solid #C9A84C;
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-size: 18px;
          color: #C9A84C;
          flex-shrink: 0;
        }

        .divider {
          width: 100%;
          height: 1px;
          background: linear-gradient(90deg, transparent, #C9A84C44, transparent);
          margin: 0;
        }

        .tag {
          font-family: 'Space Mono', monospace;
          font-size: 9px;
          letter-spacing: 2px;
          padding: 4px 8px;
          border: 1px solid currentColor;
          display: inline-block;
        }

        .income-badge {
          font-family: 'Space Mono', monospace;
          font-size: 11px;
          background: rgba(201,168,76,0.12);
          border: 1px solid rgba(201,168,76,0.4);
          padding: 6px 12px;
          color: #C9A84C;
        }

        .principle-row {
          display: flex; gap: 20px; align-items: flex-start;
          border-bottom: 1px solid rgba(201,168,76,0.1);
          padding: 18px 0;
          transition: background 0.2s;
        }
        .principle-row:hover { background: rgba(201,168,76,0.04); }

        .ticker-item {
          animation: fadeSlide 0.5s ease;
        }
        @keyframes fadeSlide {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .fade-in {
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 0.8s ease, transform 0.8s ease;
        }
        .fade-in.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .grain {
          position: fixed; top:0; left:0; width:100%; height:100%;
          pointer-events: none; z-index: 0;
          opacity: 0.025;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
        }

        .section-label {
          font-family: 'Space Mono', monospace;
          font-size: 9px;
          letter-spacing: 4px;
          color: #C9A84C;
          text-transform: uppercase;
        }

        .action-line {
          font-family: 'Space Mono', monospace;
          font-size: 10px;
          color: #C9A84C;
          letter-spacing: 1px;
          padding: 8px 0 0;
          border-top: 1px solid rgba(201,168,76,0.25);
          margin-top: 12px;
        }

        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #080808; }
        ::-webkit-scrollbar-thumb { background: #C9A84C33; }
      `}</style>

      <div className="grain" />

      {/* HEADER BAR */}
      <div style={{ borderBottom: "1px solid rgba(201,168,76,0.2)", padding: "14px 40px", display: "flex", justifyContent: "space-between", alignItems: "center", position: "relative", zIndex: 2 }}>
        <span className="mono" style={{ fontSize: 10, letterSpacing: 4, color: "#C9A84C88" }}>BLUEPRINT</span>
        <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
          <span className="mono" style={{ fontSize: 9, letterSpacing: 2, color: "#C9A84C88" }}>NOW LIVE:</span>
          <span key={ticker} className="ticker-item mono" style={{ fontSize: 10, letterSpacing: 3, color: "#C9A84C" }}>{currentTicker}</span>
        </div>
        <span className="mono" style={{ fontSize: 10, letterSpacing: 4, color: "#C9A84C88" }}>2026</span>
      </div>

      {/* HERO */}
      <div className={`fade-in ${visible ? "visible" : ""}`} style={{ padding: "clamp(48px,8vw,100px) clamp(24px,6vw,80px)", position: "relative", zIndex: 2 }}>
        <p className="section-label" style={{ marginBottom: 24 }}>The Definitive Guide</p>
        <h1 className="hero-title">
          AI <span className="gold-stroke">Wealth</span><br />
          Creation<br />
          <span className="gold">Blueprint</span>
        </h1>
        <div style={{ marginTop: 40, display: "flex", gap: 40, flexWrap: "wrap", alignItems: "flex-end" }}>
          <p style={{ fontFamily: "'Libre Baskerville', serif", fontSize: "clamp(14px,2vw,18px)", lineHeight: 1.7, color: "#C8B89088", maxWidth: 480 }}>
            Four income streams. Five phases. Six iron laws.<br />
            A battle-tested roadmap from $0 to $10K/mo using AI tools available today.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {["Claude Code", "MCP Servers", "AI Agents", "Micro-SaaS"].map(t => (
              <span key={t} className="mono" style={{ fontSize: 9, letterSpacing: 3, color: "#C9A84C66" }}>— {t}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="divider" />

      {/* FOUR PILLARS */}
      <div style={{ padding: "clamp(48px,6vw,80px) clamp(24px,6vw,80px)", position: "relative", zIndex: 2 }}>
        <p className="section-label" style={{ marginBottom: 32 }}>§ 01 — The Four Income Pillars</p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 2, marginBottom: 40 }}>
          {pillars.map((p, i) => (
            <div
              key={p.id}
              className={`pillar-card ${activePillar === i ? "active" : ""}`}
              onClick={() => setActivePillar(i)}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                <span className="mono" style={{ fontSize: 11, color: "#C9A84C55", letterSpacing: 2 }}>{p.id}</span>
                <span className="tag" style={{ color: p.color, borderColor: `${p.color}44`, fontSize: 8 }}>{p.tag}</span>
              </div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, marginBottom: 6, color: activePillar === i ? "#C9A84C" : "#F0E6CC" }}>{p.title}</h3>
              <p style={{ fontFamily: "'Libre Baskerville', serif", fontSize: 12, color: "#C8B89066", fontStyle: "italic", marginBottom: 16 }}>{p.subtitle}</p>
              <span className="income-badge">{p.income}</span>
            </div>
          ))}
        </div>

        {/* Expanded Pillar Detail */}
        <div style={{ border: "1px solid rgba(201,168,76,0.2)", padding: "32px", background: "rgba(201,168,76,0.04)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 16, marginBottom: 24 }}>
            <div>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px,4vw,38px)", fontWeight: 900, color: "#C9A84C" }}>
                {pillars[activePillar].title}
              </h2>
              <p style={{ fontFamily: "'Libre Baskerville', serif", fontStyle: "italic", color: "#C8B89077", marginTop: 4 }}>
                {pillars[activePillar].subtitle}
              </p>
            </div>
            <span className="income-badge" style={{ fontSize: 14, padding: "10px 20px" }}>
              {pillars[activePillar].income}
            </span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12 }}>
            {pillars[activePillar].items.map((item, i) => (
              <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                <span style={{ color: "#C9A84C", marginTop: 2, flexShrink: 0 }}>◆</span>
                <p style={{ fontFamily: "'Libre Baskerville', serif", fontSize: 13, lineHeight: 1.6, color: "#D4C4A0" }}>{item}</p>
              </div>
            ))}
          </div>
          <p className="action-line">▶ {pillars[activePillar].action}</p>
        </div>
      </div>

      <div className="divider" />

      {/* TIMELINE */}
      <div style={{ padding: "clamp(48px,6vw,80px) clamp(24px,6vw,80px)", position: "relative", zIndex: 2 }}>
        <p className="section-label" style={{ marginBottom: 40 }}>§ 02 — The 12-Month Roadmap</p>

        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {timeline.map((t, i) => (
            <div key={i} style={{ display: "flex", gap: 24, alignItems: "flex-start", paddingBottom: 32, paddingTop: i === 0 ? 0 : 32, borderTop: i !== 0 ? "1px solid rgba(201,168,76,0.1)" : "none" }}>
              <div className="timeline-dot">{t.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", gap: 16, alignItems: "baseline", flexWrap: "wrap", marginBottom: 8 }}>
                  <span className="mono" style={{ fontSize: 10, color: "#C9A84C", letterSpacing: 2 }}>{t.phase}</span>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(18px,2.5vw,26px)", fontWeight: 700 }}>{t.label}</h3>
                </div>
                <p style={{ fontFamily: "'Libre Baskerville', serif", fontSize: 14, lineHeight: 1.7, color: "#C8B89088", maxWidth: 580 }}>{t.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="divider" />

      {/* IRON LAWS */}
      <div style={{ padding: "clamp(48px,6vw,80px) clamp(24px,6vw,80px)", position: "relative", zIndex: 2 }}>
        <p className="section-label" style={{ marginBottom: 40 }}>§ 03 — The Six Iron Laws</p>

        <div>
          {principles.map((p, i) => (
            <div key={i} className="principle-row" style={{ paddingLeft: 8, paddingRight: 8 }}>
              <span className="mono" style={{ fontSize: 10, color: "#C9A84C44", letterSpacing: 2, minWidth: 28, paddingTop: 2 }}>{p.num}</span>
              <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(16px,2.2vw,24px)", fontWeight: 400, fontStyle: "italic" }}>{p.text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="divider" />

      {/* STACK TABLE */}
      <div style={{ padding: "clamp(48px,6vw,80px) clamp(24px,6vw,80px)", position: "relative", zIndex: 2 }}>
        <p className="section-label" style={{ marginBottom: 40 }}>§ 04 — The Essential Stack</p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 24 }}>
          {[
            { cat: "Build", tools: ["Claude Code", "VS Code + Claude ext.", "GitHub Copilot", "Cursor"] },
            { cat: "Deploy", tools: ["Vercel / Netlify", "Railway / Fly.io", "Cloudflare Workers", "Supabase"] },
            { cat: "Automate", tools: ["n8n (self-hosted)", "Make (Integromat)", "Claude MCP servers", "Zapier AI"] },
            { cat: "Sell", tools: ["Stripe", "Lemon Squeezy", "Gumroad", "Beehiiv (newsletter)"] },
          ].map((col) => (
            <div key={col.cat} style={{ borderTop: "2px solid #C9A84C44", paddingTop: 20 }}>
              <p className="mono" style={{ fontSize: 10, letterSpacing: 3, color: "#C9A84C", marginBottom: 16 }}>{col.cat.toUpperCase()}</p>
              {col.tools.map(t => (
                <div key={t} style={{ display: "flex", gap: 10, alignItems: "center", padding: "8px 0", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                  <span style={{ color: "#C9A84C55", fontSize: 8 }}>▶</span>
                  <span style={{ fontFamily: "'Libre Baskerville', serif", fontSize: 13, color: "#D4C4A0" }}>{t}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="divider" />

      {/* FOOTER CTA */}
      <div style={{ padding: "clamp(60px,8vw,100px) clamp(24px,6vw,80px)", textAlign: "center", position: "relative", zIndex: 2 }}>
        <p className="section-label" style={{ marginBottom: 24 }}>The window is open. Now.</p>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px,6vw,72px)", fontWeight: 900, lineHeight: 1, marginBottom: 32 }}>
          The best time to start<br />
          <span className="gold">was yesterday.</span><br />
          <span style={{ fontStyle: "italic", fontWeight: 400, fontSize: "0.7em", color: "#C8B89066" }}>The second best is now.</span>
        </h2>
        <p className="mono" style={{ fontSize: 10, letterSpacing: 3, color: "#C9A84C44" }}>© 2026 AI WEALTH BLUEPRINT — ALL RIGHTS RESERVED</p>
      </div>
    </div>
  );
}
