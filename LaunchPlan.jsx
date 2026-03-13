import { useState } from "react";

const data = {
  channelNames: [
    { name: "Synthetic Minds", tagline: "Where AI meets clarity", why: "Sounds editorial & credible — great for long-term brand authority" },
    { name: "The Algorithm Room", tagline: "Inside the machines shaping tomorrow", why: "Curiosity-driven, positions you as an insider" },
    { name: "Zero Code Future", tagline: "AI tools, real results, no fluff", why: "High SEO appeal, speaks directly to beginners & builders" },
    { name: "Neural Dispatch", tagline: "Your daily briefing on AI & tech", why: "Feels like a media outlet — scalable to newsletter, podcast" },
    { name: "Promptcraft", tagline: "Master the tools. Shape the future.", why: "Short, ownable, perfect for the prompt-engineering wave" },
  ],
  pillars: [
    { icon: "⚡", title: "AI Tool Breakdowns", desc: "Deep dives on tools like Claude, Midjourney, Sora, Perplexity — what they do, who they're for, and honest verdicts." },
    { icon: "💰", title: "AI for Income", desc: "How real people use AI to earn money — freelancing, SaaS, content, automation. High search intent, high watch time." },
    { icon: "🔮", title: "What's Coming Next", desc: "News analysis & predictions on AI releases and tech shifts. Positions you as a trusted voice on the future." },
    { icon: "🛠️", title: "Workflows & Tutorials", desc: "Step-by-step walkthroughs of AI-powered workflows. Evergreen, highly shareable, drives subscribers." },
  ],
  videos: [
    { n: 1, title: "I Built a Full Business Using Only AI — Here's What Happened", hook: "Viral potential + tests your own workflow end-to-end", week: "Week 1" },
    { n: 2, title: "Claude vs ChatGPT: Which AI Actually Wins in 2025?", hook: "Evergreen comparison — massive search volume", week: "Week 1" },
    { n: 3, title: "5 AI Tools That Replace a Full-Time Employee", hook: "List format performs consistently across all niches", week: "Week 2" },
    { n: 4, title: "How to Make Money with AI in 30 Days (Realistic Plan)", hook: "Monetization + AI = top-performing combo", week: "Week 2" },
    { n: 5, title: "The AI Tool That Writes Better Than Most Humans", hook: "Provocative title, strong retention hook", week: "Week 3" },
    { n: 6, title: "I Automated My Entire Content Workflow with AI", hook: "Meta appeal — your audience wants this exact thing", week: "Week 3" },
    { n: 7, title: "Google's Secret AI Features Nobody Is Talking About", hook: "'Secret' framing drives clicks every time", week: "Week 4" },
    { n: 8, title: "Why 90% of People Use ChatGPT Wrong", hook: "Negative framing + authority = high CTR", week: "Week 4" },
    { n: 9, title: "The AI News That Changes Everything This Month", hook: "First recurring series — trains subscribers to return", week: "Week 5" },
    { n: 10, title: "Build a Faceless YouTube Channel with AI (Full Guide)", hook: "Meta + tutorial = massive niche overlap", week: "Week 5" },
  ],
  timeline: [
    { phase: "Month 1–2", label: "Foundation", color: "#00ff87", tasks: ["Publish 16 videos (2/week)", "Test 3 thumbnail styles", "Find your top 2 content pillars", "Target: 200–400 subs"] },
    { phase: "Month 3–4", label: "Momentum", color: "#60efff", tasks: ["Double down on best-performing format", "Add end screens + cards to all videos", "Start a weekly 'AI News' series", "Target: 500–900 subs"] },
    { phase: "Month 5–6", label: "Push", color: "#ff6b6b", tasks: ["Post a viral-targeted video every 2 weeks", "Optimize old thumbnails/titles", "Engage comments to boost algorithm", "Target: 1,000 subs + 4,000 watch hrs"] },
    { phase: "Month 7+", label: "Monetized", color: "#ffd60a", tasks: ["Apply for YPP", "Add affiliate links (AI tool referrals)", "Launch digital product or newsletter", "Target: First $100–$500/month"] },
  ],
  toolStack: [
    { tool: "Claude / ChatGPT", use: "Scripts, titles, descriptions, research" },
    { tool: "ElevenLabs (free tier)", use: "AI voiceover — upgrade when monetized" },
    { tool: "Canva", use: "Thumbnails — free, fast, effective" },
    { tool: "CapCut", use: "Video editing — free, AI auto-captions built in" },
    { tool: "Pictory / InVideo AI", use: "Turn scripts into video automatically" },
  ],
};

export default function LaunchPlan() {
  const [activeTab, setActiveTab] = useState("names");

  const tabs = [
    { id: "names", label: "Channel Names" },
    { id: "pillars", label: "Content Pillars" },
    { id: "videos", label: "First 10 Videos" },
    { id: "timeline", label: "Timeline" },
    { id: "tools", label: "Tool Stack" },
  ];

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0a0f",
      fontFamily: "'DM Mono', 'Courier New', monospace",
      color: "#e8e8f0",
      padding: "0",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=Syne:wght@700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #0a0a0f; }
        ::-webkit-scrollbar-thumb { background: #00ff87; border-radius: 2px; }
        .tab-btn { transition: all 0.2s; cursor: pointer; border: none; }
        .tab-btn:hover { opacity: 0.8; }
        .card { transition: transform 0.2s, border-color 0.2s; }
        .card:hover { transform: translateY(-2px); }
        .glow { box-shadow: 0 0 30px rgba(0,255,135,0.15); }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .fade-in { animation: fadeIn 0.4s ease forwards; }
        .grid-bg {
          background-image: linear-gradient(rgba(0,255,135,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,255,135,0.03) 1px, transparent 1px);
          background-size: 40px 40px;
        }
      `}</style>

      {/* Header */}
      <div className="grid-bg" style={{ borderBottom: "1px solid #1a1a2e", padding: "48px 32px 40px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#00ff87", boxShadow: "0 0 12px #00ff87" }} />
            <span style={{ fontSize: 11, letterSpacing: 3, color: "#00ff87", textTransform: "uppercase" }}>YouTube Launch Plan</span>
          </div>
          <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 800, lineHeight: 1.1, marginBottom: 16 }}>
            AI & Tech<br />
            <span style={{ color: "#00ff87" }}>Faceless Channel</span>
          </h1>
          <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
            {[["Niche", "AI & Tech"], ["Cadence", "2 videos/week"], ["Tools", "Claude + ChatGPT"], ["Goal", "YPP in 6 months"]].map(([k, v]) => (
              <div key={k}>
                <div style={{ fontSize: 10, color: "#555", letterSpacing: 2, textTransform: "uppercase", marginBottom: 2 }}>{k}</div>
                <div style={{ fontSize: 13, color: "#e8e8f0" }}>{v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ borderBottom: "1px solid #1a1a2e", padding: "0 32px", overflowX: "auto" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", display: "flex", gap: 0 }}>
          {tabs.map(t => (
            <button
              key={t.id}
              className="tab-btn"
              onClick={() => setActiveTab(t.id)}
              style={{
                padding: "16px 20px",
                background: "none",
                color: activeTab === t.id ? "#00ff87" : "#444",
                fontSize: 12,
                letterSpacing: 1.5,
                textTransform: "uppercase",
                borderBottom: activeTab === t.id ? "2px solid #00ff87" : "2px solid transparent",
                whiteSpace: "nowrap",
              }}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "40px 32px" }}>

        {/* NAMES */}
        {activeTab === "names" && (
          <div className="fade-in">
            <p style={{ color: "#555", fontSize: 12, letterSpacing: 1, marginBottom: 28, textTransform: "uppercase" }}>Pick one that you can own long-term — think domain, handle, brand.</p>
            {data.channelNames.map((c, i) => (
              <div key={i} className="card glow" style={{
                border: "1px solid #1a1a2e", borderRadius: 8, padding: "24px 28px",
                marginBottom: 16, background: "#0d0d18",
              }}>
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
                  <div>
                    <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 800, color: "#fff", marginBottom: 4 }}>{c.name}</div>
                    <div style={{ fontSize: 12, color: "#00ff87", marginBottom: 10 }}>"{c.tagline}"</div>
                    <div style={{ fontSize: 13, color: "#888", lineHeight: 1.6 }}>{c.why}</div>
                  </div>
                  <div style={{ fontSize: 11, color: "#333", fontWeight: 500, minWidth: 24 }}>0{i + 1}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* PILLARS */}
        {activeTab === "pillars" && (
          <div className="fade-in">
            <p style={{ color: "#555", fontSize: 12, letterSpacing: 1, marginBottom: 28, textTransform: "uppercase" }}>Build every video inside one of these 4 buckets — consistency trains the algorithm.</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
              {data.pillars.map((p, i) => (
                <div key={i} className="card" style={{
                  border: "1px solid #1a1a2e", borderRadius: 8, padding: "28px",
                  background: "#0d0d18",
                }}>
                  <div style={{ fontSize: 28, marginBottom: 12 }}>{p.icon}</div>
                  <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 16, fontWeight: 700, color: "#fff", marginBottom: 10 }}>{p.title}</div>
                  <div style={{ fontSize: 13, color: "#777", lineHeight: 1.7 }}>{p.desc}</div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 28, padding: "20px 24px", background: "#0d0d18", border: "1px solid #1a1a2e", borderLeft: "3px solid #00ff87", borderRadius: 6 }}>
              <div style={{ fontSize: 12, color: "#00ff87", marginBottom: 6, letterSpacing: 1, textTransform: "uppercase" }}>Strategy Note</div>
              <div style={{ fontSize: 13, color: "#888", lineHeight: 1.7 }}>
                Rotate between "AI for Income" and "Tool Breakdowns" for your first 20 videos — these two pillars have the highest search volume in your niche and the best chance of early traction.
              </div>
            </div>
          </div>
        )}

        {/* VIDEOS */}
        {activeTab === "videos" && (
          <div className="fade-in">
            <p style={{ color: "#555", fontSize: 12, letterSpacing: 1, marginBottom: 28, textTransform: "uppercase" }}>5 weeks of content — titles are optimized for CTR and search intent.</p>
            {data.videos.map((v, i) => (
              <div key={i} className="card" style={{
                border: "1px solid #1a1a2e", borderRadius: 8, padding: "20px 24px",
                marginBottom: 12, background: "#0d0d18",
                display: "flex", gap: 20, alignItems: "flex-start",
              }}>
                <div style={{ minWidth: 36, height: 36, borderRadius: 6, background: "#0a0a0f", border: "1px solid #1a1a2e", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: "#00ff87", fontWeight: 500 }}>
                  {String(v.n).padStart(2, "0")}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, color: "#e8e8f0", lineHeight: 1.5, marginBottom: 6 }}>"{v.title}"</div>
                  <div style={{ fontSize: 12, color: "#555" }}>↳ {v.hook}</div>
                </div>
                <div style={{ fontSize: 10, color: "#333", whiteSpace: "nowrap", paddingTop: 4 }}>{v.week}</div>
              </div>
            ))}
          </div>
        )}

        {/* TIMELINE */}
        {activeTab === "timeline" && (
          <div className="fade-in">
            <p style={{ color: "#555", fontSize: 12, letterSpacing: 1, marginBottom: 28, textTransform: "uppercase" }}>Realistic path to 1,000 subs + 4,000 watch hours at 2 videos/week.</p>
            {data.timeline.map((t, i) => (
              <div key={i} style={{ display: "flex", gap: 24, marginBottom: 32 }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <div style={{ width: 12, height: 12, borderRadius: "50%", background: t.color, boxShadow: `0 0 12px ${t.color}`, marginTop: 4 }} />
                  {i < data.timeline.length - 1 && <div style={{ width: 1, flex: 1, background: "#1a1a2e", marginTop: 8 }} />}
                </div>
                <div style={{ flex: 1, paddingBottom: 8 }}>
                  <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 12, flexWrap: "wrap" }}>
                    <span style={{ fontFamily: "'Syne', sans-serif", fontSize: 18, fontWeight: 700, color: "#fff" }}>{t.phase}</span>
                    <span style={{ fontSize: 10, padding: "3px 10px", borderRadius: 20, background: `${t.color}18`, color: t.color, border: `1px solid ${t.color}40`, letterSpacing: 1, textTransform: "uppercase" }}>{t.label}</span>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {t.tasks.map((task, j) => (
                      <div key={j} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                        <span style={{ color: t.color, marginTop: 1, fontSize: 12 }}>→</span>
                        <span style={{ fontSize: 13, color: "#888", lineHeight: 1.5 }}>{task}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
            <div style={{ padding: "20px 24px", background: "#0d0d18", border: "1px solid #1a1a2e", borderLeft: "3px solid #ffd60a", borderRadius: 6 }}>
              <div style={{ fontSize: 12, color: "#ffd60a", marginBottom: 6, letterSpacing: 1, textTransform: "uppercase" }}>Reality Check</div>
              <div style={{ fontSize: 13, color: "#888", lineHeight: 1.7 }}>
                At 2 videos/week in AI & Tech, channels that hit their first viral video (100K+ views) typically reach monetization in 3–5 months. Without a breakout video, expect 6–9 months. The key variable is thumbnail + title testing, not production quality.
              </div>
            </div>
          </div>
        )}

        {/* TOOLS */}
        {activeTab === "tools" && (
          <div className="fade-in">
            <p style={{ color: "#555", fontSize: 12, letterSpacing: 1, marginBottom: 28, textTransform: "uppercase" }}>Full AI stack — start free, upgrade only after your first monetization check.</p>
            {data.toolStack.map((t, i) => (
              <div key={i} className="card" style={{
                border: "1px solid #1a1a2e", borderRadius: 8, padding: "20px 28px",
                marginBottom: 12, background: "#0d0d18",
                display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, flexWrap: "wrap",
              }}>
                <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 15, fontWeight: 700, color: "#fff" }}>{t.tool}</div>
                <div style={{ fontSize: 13, color: "#666", maxWidth: 400, textAlign: "right" }}>{t.use}</div>
              </div>
            ))}
            <div style={{ marginTop: 28, padding: "20px 24px", background: "#0d0d18", border: "1px solid #1a1a2e", borderLeft: "3px solid #60efff", borderRadius: 6 }}>
              <div style={{ fontSize: 12, color: "#60efff", marginBottom: 6, letterSpacing: 1, textTransform: "uppercase" }}>Your Immediate Next Step</div>
              <div style={{ fontSize: 13, color: "#888", lineHeight: 1.7 }}>
                You already have Claude + ChatGPT — that covers scripting, research, titles, and descriptions. Start with Canva (free) for thumbnails and CapCut (free) for editing. You can launch your entire first month with $0 in tool spend.
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
