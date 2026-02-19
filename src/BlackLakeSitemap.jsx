import React, { useState, useRef, useEffect, useCallback, Fragment } from "react";

const PHASE_COLORS = {
  1: { bg: "#1E3A5F", border: "#3B82F6", text: "#93C5FD", label: "#3B82F6", glow: "rgba(59,130,246,0.15)" },
  2: { bg: "#1A3D2E", border: "#10B981", text: "#6EE7B7", label: "#10B981", glow: "rgba(16,185,129,0.15)" },
  3: { bg: "#3D2E1A", border: "#F59E0B", text: "#FCD34D", label: "#F59E0B", glow: "rgba(245,158,11,0.15)" },
};

const HWSY_COLORS = {
  clarify: { accent: "#818CF8", bg: "rgba(129,140,248,0.08)", border: "rgba(129,140,248,0.25)" },
  operate: { accent: "#F472B6", bg: "rgba(244,114,182,0.08)", border: "rgba(244,114,182,0.25)" },
  extend: { accent: "#34D399", bg: "rgba(52,211,153,0.08)", border: "rgba(52,211,153,0.25)" },
};

const KICKER_COLORS = {
  "SERVICES": "#10B981",
  "TECHNOLOGIES": "#F59E0B",
  "HOW WE SUPPORT YOU": "#A78BFA",
};

const siteData = {
  home: { id: "home", label: "Home Page", phase: 1 },
  nav: [
    { id: "hwsy-parent", label: "How We Support You", phase: 1, type: "parent" },
    { id: "services-parent", label: "Services", phase: 1, type: "parent" },
    { id: "tech-parent", label: "Technologies", phase: 1, type: "parent" },
    { id: "industries-parent", label: "Industries", phase: 1, type: "parent" },
  ],
  hwsy: [
    { id: "clarify", label: "Clarify Your Risk\n& Strategy", phase: 1, group: "clarify", kicker: "HOW WE SUPPORT YOU" },
    { id: "operate", label: "Operate & Respond\nwith Confidence", phase: 1, group: "operate", kicker: "HOW WE SUPPORT YOU" },
    { id: "extend", label: "Extend Your\nSecurity Team", phase: 1, group: "extend", kicker: "HOW WE SUPPORT YOU" },
  ],
  services: {
    clarify: [
      { id: "advisory", label: "Advisory &\nGovernance", phase: 2, kicker: "SERVICES" },
      { id: "finops", label: "Finance Ops &\nVendor Optimization", phase: 2, kicker: "SERVICES" },
      { id: "identity", label: "Identity &\nAccess", phase: 2, kicker: "SERVICES" },
      { id: "cloud-app", label: "Cloud &\nApplication Security", phase: 2, kicker: "SERVICES" },
      { id: "data-privacy", label: "Data &\nPrivacy", phase: 2, kicker: "SERVICES" },
    ],
    operate: [
      { id: "manage", label: "Manage &\nMonitor", phase: 2, kicker: "SERVICES" },
      { id: "protect", label: "Protect &\nPrevent", phase: 2, kicker: "SERVICES" },
    ],
    extend: [
      { id: "talent", label: "Talent &\nWorkforce", phase: 2, kicker: "SERVICES" },
      { id: "specialized", label: "Specialized\nSecurity & AI", phase: 2, kicker: "SERVICES" },
    ],
  },
  technologies: {
    clarify: [
      { id: "app-sec", label: "Application\nSecurity", phase: 3, kicker: "TECHNOLOGIES" },
      { id: "data-sec", label: "Data\nSecurity", phase: 3, kicker: "TECHNOLOGIES" },
      { id: "cloud-sec", label: "Cloud\nSecurity", phase: 3, kicker: "TECHNOLOGIES" },
      { id: "ai-sec", label: "AI\nSecurity", phase: 3, kicker: "TECHNOLOGIES" },
    ],
    operate: [
      { id: "endpoint", label: "Endpoint\nSecurity", phase: 3, kicker: "TECHNOLOGIES" },
      { id: "network", label: "Network\nSecurity", phase: 3, kicker: "TECHNOLOGIES" },
      { id: "secops", label: "Security\nOperations", phase: 3, kicker: "TECHNOLOGIES" },
      { id: "threat-intel", label: "Threat\nIntelligence", phase: 3, kicker: "TECHNOLOGIES" },
      { id: "incident", label: "Incident\nResponse", phase: 3, kicker: "TECHNOLOGIES" },
      { id: "anti-ransom", label: "Anti-\nRansomware", phase: 3, kicker: "TECHNOLOGIES" },
    ],
  },
  company: [
    { id: "why-bl", label: "Why BlackLake", phase: 1 },
    { id: "leadership", label: "Leadership Team", phase: 2 },
    { id: "vendors", label: "Vendor Partners", phase: 2 },
    { id: "contact", label: "Contact Us", phase: 1 },
  ],
  utility: [
    { id: "content-lib", label: "Content Library", phase: 1 },
    { id: "blog", label: "Blog", phase: 1 },
    { id: "careers", label: "Careers", phase: 1 },
  ],
  verticals: [
    { id: "vert-1", label: "Industry\nVertical #1", phase: 2 },
    { id: "vert-2", label: "Industry\nVertical #2", phase: 2 },
    { id: "vert-3", label: "Industry\nVertical #3", phase: 3 },
    { id: "vert-4", label: "Industry\nVertical #4", phase: 3 },
    { id: "vert-5", label: "Industry\nVertical #5", phase: 3 },
  ],
};

function PageNode({ id, label, phase, isParent, groupColor, small, kicker, onRef }) {
  const ref = useRef(null);
  const pc = PHASE_COLORS[phase];
  useEffect(() => { if (ref.current && onRef) onRef(id, ref.current); }, [id, onRef]);

  const lines = label.split("\n");
  const hasKicker = !!kicker;
  const w = small ? 118 : isParent ? 150 : 138;
  const baseH = small ? 54 : isParent ? 56 : lines.length > 1 ? 58 : 48;
  const h = hasKicker ? baseH + 16 : baseH;
  const kickerColor = KICKER_COLORS[kicker] || "#64748B";

  return (
    <div ref={ref} data-node-id={id} style={{
      width: w, minHeight: h,
      background: groupColor ? groupColor.bg : pc.bg,
      border: `1.5px solid ${groupColor ? groupColor.border : pc.border}`,
      borderRadius: isParent ? 10 : 7,
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      padding: hasKicker ? "12px 8px 6px" : "6px 8px",
      position: "relative",
      boxShadow: `0 2px 12px ${pc.glow}, inset 0 1px 0 rgba(255,255,255,0.04)`,
      transition: "transform 0.2s, box-shadow 0.2s",
      cursor: "default", flexShrink: 0, gap: 1,
    }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = `0 6px 24px ${pc.glow}, inset 0 1px 0 rgba(255,255,255,0.06)`; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = `0 2px 12px ${pc.glow}, inset 0 1px 0 rgba(255,255,255,0.04)`; }}
    >
      <div style={{ position: "absolute", top: -8, right: -6, background: pc.label, color: "#0A0F1C", fontSize: 8, fontWeight: 800, padding: "1px 5px", borderRadius: 4, letterSpacing: "0.5px", fontFamily: "'JetBrains Mono', monospace" }}>P{phase}</div>

      {hasKicker && (
        <div style={{
          fontSize: 6.5, fontWeight: 800, color: kickerColor,
          textTransform: "uppercase", letterSpacing: "1.4px",
          fontFamily: "'JetBrains Mono', monospace",
          marginBottom: 3, opacity: 0.85, textAlign: "center", lineHeight: 1,
          background: `${kickerColor}12`, padding: "2px 6px", borderRadius: 3,
          border: `1px solid ${kickerColor}30`,
        }}>{kicker}</div>
      )}

      {lines.map((l, i) => (
        <div key={i} style={{
          fontSize: small ? 9.5 : isParent ? 11 : 10.5,
          fontWeight: isParent ? 700 : 600,
          color: groupColor ? groupColor.accent : pc.text,
          textAlign: "center", lineHeight: 1.25,
          fontFamily: "'DM Sans', sans-serif", letterSpacing: "-0.01em",
        }}>{l}</div>
      ))}
    </div>
  );
}

function SectionLabel({ children, color, sub }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: sub ? 6 : 10, marginTop: sub ? 4 : 0 }}>
      <div style={{ width: 3, height: sub ? 14 : 18, background: color || "#475569", borderRadius: 2 }} />
      <span style={{ fontSize: sub ? 10 : 12, fontWeight: 700, color: color || "#94A3B8", textTransform: "uppercase", letterSpacing: "1.5px", fontFamily: "'JetBrains Mono', monospace" }}>{children}</span>
    </div>
  );
}

function ConnectionLines({ nodeRefs, containerRef }) {
  const [lines, setLines] = useState([]);
  const computeLines = useCallback(() => {
    if (!containerRef.current) return;
    const cRect = containerRef.current.getBoundingClientRect();
    const sL = containerRef.current.scrollLeft, sT = containerRef.current.scrollTop;
    const gc = (id, pos = "bottom") => {
      const el = nodeRefs.current[id]; if (!el) return null;
      const r = el.getBoundingClientRect();
      return { x: r.left - cRect.left + sL + r.width / 2, y: pos === "bottom" ? r.bottom - cRect.top + sT : r.top - cRect.top + sT };
    };
    const nl = [];
    const add = (fId, tId, c, d) => { const f = gc(fId, "bottom"), t = gc(tId, "top"); if (f && t) nl.push({ from: f, to: t, color: c, dashed: d }); };

    ["hwsy-parent","services-parent","tech-parent","industries-parent"].forEach(id => add("home", id, "#334155"));
    ["clarify","operate","extend"].forEach(id => add("hwsy-parent", id, "#64748B"));
    Object.values(siteData.services).flat().forEach(s => add("services-parent", s.id, "#334155", true));
    Object.values(siteData.technologies).flat().forEach(t => add("tech-parent", t.id, "#334155", true));
    Object.entries(siteData.services).forEach(([g, svcs]) => svcs.forEach(s => add(g, s.id, HWSY_COLORS[g]?.accent || "#64748B")));
    Object.entries(siteData.technologies).forEach(([g, techs]) => {
      const gs = siteData.services[g] || [];
      if (gs.length) techs.forEach(t => add(gs[0].id, t.id, HWSY_COLORS[g]?.accent || "#64748B", true));
    });
    siteData.verticals.forEach(v => add("industries-parent", v.id, "#334155", true));
    setLines(nl);
  }, [nodeRefs, containerRef]);

  useEffect(() => {
    const t = setTimeout(computeLines, 400);
    const ro = new ResizeObserver(() => setTimeout(computeLines, 150));
    if (containerRef.current) ro.observe(containerRef.current);
    return () => { clearTimeout(t); ro.disconnect(); };
  }, [computeLines, containerRef]);

  return (
    <svg style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 0 }}>
      <defs>
        <filter id="glow"><feGaussianBlur stdDeviation="1.5" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
      </defs>
      {lines.map((l, i) => {
        const mY = l.from.y + (l.to.y - l.from.y) * 0.5;
        return (
          <path key={i}
            d={`M ${l.from.x} ${l.from.y} C ${l.from.x} ${mY}, ${l.to.x} ${mY}, ${l.to.x} ${l.to.y}`}
            stroke={l.color} strokeWidth={l.dashed ? 0.8 : 1.2}
            strokeDasharray={l.dashed ? "4 3" : "none"} fill="none"
            opacity={l.dashed ? 0.35 : 0.5}
            filter={l.dashed ? undefined : "url(#glow)"}
          />
        );
      })}
    </svg>
  );
}

const HWSY_LABELS = { clarify: "Clarify Risk & Strategy", operate: "Operate & Respond", extend: "Extend Your Team" };
const TECH_LABELS = { clarify: "Related to Clarify Risk", operate: "Related to Operate & Respond" };

export default function BlackLakeSitemap() {
  const nodeRefs = useRef({});
  const containerRef = useRef(null);
  const [activePhase, setActivePhase] = useState(null);
  const registerNode = useCallback((id, el) => { nodeRefs.current[id] = el; }, []);
  const pf = (phase) => activePhase === null || activePhase === phase;

  const rn = (item, opts = {}) => (
    <div key={item.id} style={{ opacity: pf(item.phase) ? 1 : 0.15, transition: "opacity 0.3s" }}>
      <PageNode {...item} {...opts} onRef={registerNode} />
    </div>
  );

  return (
    <div style={{ width: "100%", minHeight: "100vh", background: "#0A0F1C", color: "#E2E8F0", fontFamily: "'DM Sans', sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;600;700;800&display=swap" rel="stylesheet" />

      {/* Header */}
      <div style={{ padding: "28px 32px 0", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 16, paddingBottom: 20 }}>
          <div>
            <div style={{ fontSize: 10, fontWeight: 700, color: "#0EA5A0", textTransform: "uppercase", letterSpacing: "2px", fontFamily: "'JetBrains Mono', monospace", marginBottom: 4 }}>BlackLake Security</div>
            <h1 style={{ fontSize: 28, fontWeight: 800, color: "#F1F5F9", margin: 0, letterSpacing: "-0.03em", lineHeight: 1.1 }}>Website Sitemap</h1>
            <div style={{ fontSize: 13, color: "#64748B", marginTop: 4 }}>39 Pages &middot; 3 Phases &middot; 18 Months (Accelerate Tier)</div>
          </div>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <button onClick={() => setActivePhase(null)} style={{
              background: activePhase === null ? "#1E293B" : "transparent",
              border: `1px solid ${activePhase === null ? "#475569" : "#1E293B"}`,
              color: activePhase === null ? "#F1F5F9" : "#64748B",
              padding: "6px 14px", borderRadius: 6, fontSize: 11, fontWeight: 700, cursor: "pointer",
              fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.5px", transition: "all 0.2s"
            }}>ALL</button>
            {[1,2,3].map(p => (
              <button key={p} onClick={() => setActivePhase(activePhase === p ? null : p)} style={{
                background: activePhase === p ? PHASE_COLORS[p].bg : "transparent",
                border: `1px solid ${activePhase === p ? PHASE_COLORS[p].border : "#1E293B"}`,
                color: activePhase === p ? PHASE_COLORS[p].text : "#64748B",
                padding: "6px 14px", borderRadius: 6, fontSize: 11, fontWeight: 700, cursor: "pointer",
                fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.5px", transition: "all 0.2s",
                display: "flex", alignItems: "center", gap: 6,
              }}>
                <span style={{ width: 8, height: 8, borderRadius: "50%", background: PHASE_COLORS[p].label }} />
                Phase {p}
                <span style={{ fontSize: 9, opacity: 0.7 }}>(13)</span>
              </button>
            ))}
          </div>
        </div>

        {/* Timeline bar */}
        <div style={{ display: "flex", height: 6, borderRadius: 3, overflow: "hidden", marginBottom: 0, position: "relative" }}>
          {[1,2,3].map((p,i) => (
            <Fragment key={p}>
              {i > 0 && <div style={{ width: 2, background: "#0A0F1C" }} />}
              <div style={{ flex: 1, background: `linear-gradient(90deg, ${PHASE_COLORS[p].border}88, ${PHASE_COLORS[p].border})`, position: "relative" }}>
                <span style={{ position: "absolute", top: -16, left: "50%", transform: "translateX(-50%)", fontSize: 8, color: PHASE_COLORS[p].text, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace", whiteSpace: "nowrap" }}>
                  Months {i*6+1}&ndash;{(i+1)*6}
                </span>
              </div>
            </Fragment>
          ))}
        </div>
      </div>

      {/* Main sitemap canvas */}
      <div ref={containerRef} style={{ position: "relative", overflowX: "auto", overflowY: "auto", padding: "32px 32px 48px" }}>
        <ConnectionLines nodeRefs={nodeRefs} containerRef={containerRef} />
        <div style={{ position: "relative", zIndex: 1, minWidth: 1100 }}>

          {/* HOME */}
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 36 }}>
            {rn(siteData.home, { isParent: true })}
          </div>

          {/* NAV PARENTS */}
          <SectionLabel color="#475569">Primary Navigation</SectionLabel>
          <div style={{ display: "flex", justifyContent: "center", gap: 28, marginBottom: 40, flexWrap: "wrap" }}>
            {siteData.nav.map(n => rn(n, { isParent: true }))}
          </div>

          {/* HWSY PILLARS */}
          <SectionLabel color="#818CF8">How We Support You &rarr; Strategy Pillars</SectionLabel>
          <div style={{ display: "flex", justifyContent: "center", gap: 40, marginBottom: 16 }}>
            {siteData.hwsy.map(h => rn(h, { groupColor: HWSY_COLORS[h.group] }))}
          </div>

          <div style={{ textAlign: "center", margin: "6px 0 20px", fontSize: 9, color: "#475569", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "1px" }}>
            &#9660; EACH PILLAR CONNECTS TO ITS SERVICE &amp; TECHNOLOGY PAGES &#9660;
          </div>

          {/* SERVICES */}
          <SectionLabel color="#10B981">Service Pages (Phase 2)</SectionLabel>
          <div style={{ display: "flex", gap: 24, justifyContent: "center", marginBottom: 12, flexWrap: "wrap" }}>
            {Object.entries(siteData.services).map(([group, svcs]) => (
              <div key={group} style={{ background: HWSY_COLORS[group].bg, border: `1px solid ${HWSY_COLORS[group].border}`, borderRadius: 12, padding: "12px 14px", minWidth: 0 }}>
                <SectionLabel color={HWSY_COLORS[group].accent} sub>{HWSY_LABELS[group]}</SectionLabel>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  {svcs.map(s => rn(s, { groupColor: HWSY_COLORS[group] }))}
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", margin: "10px 0 20px", fontSize: 9, color: "#475569", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "1px" }}>
            &#9660; SERVICES LINK TO THEIR RELATED TECHNOLOGY PAGES &#9660;
          </div>

          {/* TECHNOLOGIES */}
          <SectionLabel color="#F59E0B">Technology Pages (Phase 3)</SectionLabel>
          <div style={{ display: "flex", gap: 24, justifyContent: "center", marginBottom: 40, flexWrap: "wrap" }}>
            {Object.entries(siteData.technologies).map(([group, techs]) => (
              <div key={group} style={{ background: HWSY_COLORS[group].bg, border: `1px solid ${HWSY_COLORS[group].border}`, borderRadius: 12, padding: "12px 14px" }}>
                <SectionLabel color={HWSY_COLORS[group].accent} sub>{TECH_LABELS[group]}</SectionLabel>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  {techs.map(t => rn(t))}
                </div>
              </div>
            ))}
          </div>

          {/* BOTTOM ROW */}
          <div style={{ display: "flex", gap: 24, justifyContent: "center", flexWrap: "wrap" }}>
            <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 12, padding: "12px 14px" }}>
              <SectionLabel color="#94A3B8" sub>Industry Verticals</SectionLabel>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>{siteData.verticals.map(v => rn(v, { small: true }))}</div>
            </div>
            <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 12, padding: "12px 14px" }}>
              <SectionLabel color="#94A3B8" sub>Company</SectionLabel>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>{siteData.company.map(c => rn(c, { small: true }))}</div>
            </div>
            <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 12, padding: "12px 14px" }}>
              <SectionLabel color="#94A3B8" sub>Utility</SectionLabel>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>{siteData.utility.map(u => rn(u, { small: true }))}</div>
            </div>
          </div>

          {/* Legend */}
          <div style={{ marginTop: 40, display: "flex", justifyContent: "center", gap: 24, flexWrap: "wrap", padding: "16px 0", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
            <div style={{ fontSize: 9, color: "#475569", fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, letterSpacing: "1px", alignSelf: "center" }}>LEGEND:</div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <svg width="28" height="10"><line x1="0" y1="5" x2="28" y2="5" stroke="#64748B" strokeWidth="1.2" /></svg>
              <span style={{ fontSize: 10, color: "#64748B", fontFamily: "'JetBrains Mono', monospace" }}>Parent &rarr; Child</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <svg width="28" height="10"><line x1="0" y1="5" x2="28" y2="5" stroke="#64748B" strokeWidth="0.8" strokeDasharray="4 3" /></svg>
              <span style={{ fontSize: 10, color: "#64748B", fontFamily: "'JetBrains Mono', monospace" }}>Cross-links</span>
            </div>
            {Object.entries(KICKER_COLORS).map(([k, c]) => (
              <div key={k} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <div style={{ background: `${c}20`, border: `1px solid ${c}50`, color: c, fontSize: 7, fontWeight: 800, padding: "2px 6px", borderRadius: 3, fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.8px" }}>{k}</div>
                <span style={{ fontSize: 10, color: "#64748B", fontFamily: "'JetBrains Mono', monospace" }}>Kicker</span>
              </div>
            ))}
            {Object.entries(HWSY_COLORS).map(([key, val]) => (
              <div key={key} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <div style={{ width: 10, height: 10, borderRadius: 3, background: val.accent }} />
                <span style={{ fontSize: 10, color: "#64748B", fontFamily: "'JetBrains Mono', monospace", textTransform: "capitalize" }}>{key}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
