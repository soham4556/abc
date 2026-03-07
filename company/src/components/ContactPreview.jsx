import { useState, useEffect, useRef } from "react";

const SERVICES = [
  "AI / ML",
  "Data Engineering",
  "Cloud & DevOps",
  "Products",
  "Consulting",
];

export default function ContactPreview() {
  const [focused, setFocused] = useState(null);
  const [selected, setSelected] = useState([]);
  const [vals, setVals] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [mouse, setMouse] = useState({ x: 0.5, y: 0.5 });
  const [loaded, setLoaded] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 100);
    const move = (e) => {
      if (!ref.current) return;
      const r = ref.current.getBoundingClientRect();
      setMouse({
        x: (e.clientX - r.left) / r.width,
        y: (e.clientY - r.top) / r.height,
      });
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  const toggle = (t) =>
    setSelected((p) => (p.includes(t) ? p.filter((x) => x !== t) : [...p, t]));
  const change = (e) =>
    setVals((p) => ({ ...p, [e.target.name]: e.target.value }));
  const submit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  const contactItems = [
    {
      icon: "✦",
      color: "#00e5a0",
      label: "sales@payivva.com",
      sub: "Drop us a line",
    },
    {
      icon: "◈",
      color: "#7c3aed",
      label: "Payivva Technologies Private Limited",
      sub: "Official company name",
    },
    {
      icon: "◉",
      color: "#f43f5e",
      label: "Bungalow No. 50, Ravi Vihar Society, Undri, Pune – 411060",
      sub: "Maharashtra, India",
    },
  ];

  return (
    <div
      ref={ref}
      style={{
        minHeight: "100vh",
        background: "#03050a",
        fontFamily: "'Syne', 'Plus Jakarta Sans', system-ui, sans-serif",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 24px",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap');
        * { box-sizing: border-box; }
        ::selection { background: rgba(0,229,160,0.3); color: white; }
        input, textarea {
          background: transparent !important;
          color: white !important;
          font-family: 'Plus Jakarta Sans', sans-serif !important;
          font-size: 15px !important;
          font-weight: 400 !important;
          width: 100%;
          border: none;
          outline: none;
          resize: none;
          display: block;
        }
        input::placeholder, textarea::placeholder {
          color: rgba(255,255,255,0.2) !important;
          font-style: italic;
        }
        @keyframes aurora1 { 0%,100%{transform:translate(0,0) scale(1)} 33%{transform:translate(60px,-40px) scale(1.15)} 66%{transform:translate(-40px,30px) scale(0.9)} }
        @keyframes aurora2 { 0%,100%{transform:translate(0,0) scale(1.1)} 50%{transform:translate(-80px,50px) scale(0.85)} }
        @keyframes aurora3 { 0%,100%{transform:translate(0,0) scale(0.95)} 40%{transform:translate(50px,60px) scale(1.2)} }
        @keyframes pulsering { 0%{transform:scale(1);opacity:0.7} 100%{transform:scale(2);opacity:0} }
        @keyframes floatdot { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-7px)} }
        @keyframes slideup { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }
        @keyframes shimmerBtn { 0%{background-position:0% center} 100%{background-position:200% center} }
        @keyframes successPop { 0%{transform:scale(0) rotate(-10deg);opacity:0} 60%{transform:scale(1.1) rotate(2deg)} 100%{transform:scale(1) rotate(0deg);opacity:1} }
        @keyframes spinSlow { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes spinRev { from{transform:rotate(360deg)} to{transform:rotate(0deg)} }
        @keyframes lineIn { from{width:0} to{width:100%} }
        .slide-in { animation: slideup 0.65s ease forwards; }
        .contact-row { transition: transform 0.28s ease, background 0.28s ease, border-color 0.28s ease; }
        .contact-row:hover { transform: translateX(8px); background: rgba(255,255,255,0.06) !important; }
        .service-chip { transition: all 0.22s cubic-bezier(0.34,1.56,0.64,1); }
        .service-chip:hover { transform: translateY(-2px) scale(1.04); }
        .field-wrap { position:relative; padding-bottom:12px; border-bottom:1px solid rgba(255,255,255,0.1); }
        .field-wrap.focused { border-bottom-color: transparent; }
        .field-wrap .line { position:absolute; bottom:-1px; left:0; height:1px; width:0; background:linear-gradient(90deg,#00e5a0,#7c3aed); }
        .field-wrap.focused .line { animation: lineIn 0.35s ease forwards; }
        .btn-main { transition: transform 0.2s ease, box-shadow 0.2s ease; }
        .btn-main:hover { transform: translateY(-3px) !important; box-shadow: 0 0 60px rgba(0,229,160,0.5), 0 16px 48px rgba(0,0,0,0.5) !important; }
        @media (max-width: 860px) {
          .main-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>

      {/* Background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          overflow: "hidden",
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 700,
            height: 700,
            borderRadius: "50%",
            top: "-20%",
            left: "-15%",
            background:
              "radial-gradient(circle, rgba(124,58,237,0.18) 0%, transparent 65%)",
            animation: "aurora1 12s ease-in-out infinite",
            filter: "blur(60px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 600,
            height: 600,
            borderRadius: "50%",
            bottom: "-25%",
            right: "-10%",
            background:
              "radial-gradient(circle, rgba(0,229,160,0.14) 0%, transparent 65%)",
            animation: "aurora2 15s ease-in-out infinite",
            filter: "blur(70px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 500,
            height: 500,
            borderRadius: "50%",
            top: "40%",
            left: "45%",
            background:
              "radial-gradient(circle, rgba(244,63,94,0.10) 0%, transparent 65%)",
            animation: "aurora3 18s ease-in-out infinite",
            filter: "blur(80px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            pointerEvents: "none",
            width: 500,
            height: 500,
            borderRadius: "50%",
            left: `calc(${mouse.x * 100}% - 250px)`,
            top: `calc(${mouse.y * 100}% - 250px)`,
            background:
              "radial-gradient(circle, rgba(0,229,160,0.07) 0%, transparent 60%)",
            transition: "left 0.12s ease, top 0.12s ease",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      {/* Main grid */}
      <div
        className="main-grid"
        style={{
          position: "relative",
          zIndex: 10,
          width: "100%",
          maxWidth: 1200,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 64,
          alignItems: "stretch",
        }}
      >
        {/* LEFT */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 44,
            justifyContent: "space-between",
          }}
        >
          {/* Eyebrow tag */}
          <div
            className="slide-in"
            style={{
              animationDelay: "0ms",
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              width: "fit-content",
              padding: "7px 18px",
              borderRadius: 100,
              background: "rgba(0,229,160,0.08)",
              border: "1px solid rgba(0,229,160,0.25)",
            }}
          >
            <div style={{ position: "relative", width: 8, height: 8 }}>
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: "#00e5a0",
                  position: "absolute",
                }}
              />
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: "#00e5a0",
                  position: "absolute",
                  animation: "pulsering 1.6s ease-out infinite",
                }}
              />
            </div>
            <span
              style={{
                color: "#00e5a0",
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
              }}
            >
              GET IN TOUCH
            </span>
          </div>

          {/* Headline */}
          <div className="slide-in" style={{ animationDelay: "80ms" }}>
            <h1
              style={{
                fontSize: "clamp(46px,5.5vw,74px)",
                fontWeight: 700,
                lineHeight: 1.0,
                fontFamily: "'Syne',sans-serif",
                letterSpacing: "-0.03em",
                color: "white",
                margin: 0,
              }}
            >
              <span style={{ display: "block" }}>Let's build</span>
              <span
                style={{
                  display: "block",
                  background:
                    "linear-gradient(120deg, #00e5a0 0%, #7c3aed 45%, #f43f5e 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundSize: "200% auto",
                  animation: "shimmerBtn 5s linear infinite",
                }}
              >
                something
              </span>
              <span
                style={{ display: "block", color: "rgba(255,255,255,0.3)" }}
              >
                extraordinary.
              </span>
            </h1>
            <p
              style={{
                marginTop: 22,
                color: "rgba(255,255,255,0.45)",
                fontSize: 16,
                lineHeight: 1.8,
                fontFamily: "'Plus Jakarta Sans',sans-serif",
                fontWeight: 400,
                maxWidth: 420,
              }}
            >
              Drop us a message — our team responds within{" "}
              <span style={{ color: "white", fontWeight: 600 }}>24 hours</span>{" "}
              with innovative, tailored solutions.
            </p>
          </div>

          {/* Stats */}
          <div
            className="slide-in"
            style={{ animationDelay: "160ms", display: "flex", gap: 40 }}
          >
            {[
              ["500+", "Projects", "#00e5a0"],
              ["7+", "Years", "#7c3aed"],
              ["98%", "Satisfaction", "#f59e0b"],
            ].map(([n, l, c]) => (
              <div key={l}>
                <div
                  style={{
                    fontSize: 44,
                    fontWeight: 800,
                    fontFamily: "'Syne',sans-serif",
                    letterSpacing: "-0.03em",
                    lineHeight: 1,
                    background: `linear-gradient(120deg, ${c}, rgba(255,255,255,0.9))`,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  {n}
                </div>
                <div
                  style={{
                    fontSize: 11,
                    color: "rgba(255,255,255,0.3)",
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    fontWeight: 600,
                    marginTop: 6,
                  }}
                >
                  {l}
                </div>
              </div>
            ))}
          </div>

          {/* Contact cards */}
          <div
            className="slide-in"
            style={{
              animationDelay: "240ms",
              display: "flex",
              flexDirection: "column",
              gap: 10,
            }}
          >
            {contactItems.map((item, i) => (
              <div
                key={i}
                className="contact-row"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  padding: "14px 18px",
                  borderRadius: 16,
                  cursor: "pointer",
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.07)",
                }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 13,
                    flexShrink: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 18,
                    fontWeight: 700,
                    color: item.color,
                    background: `${item.color}15`,
                    border: `1px solid ${item.color}30`,
                  }}
                >
                  {item.icon}
                </div>
                <div>
                  <div
                    style={{
                      color: "white",
                      fontWeight: 600,
                      fontSize: 14,
                      fontFamily: "'Plus Jakarta Sans',sans-serif",
                    }}
                  >
                    {item.label}
                  </div>
                  <div
                    style={{
                      color: "rgba(255,255,255,0.35)",
                      fontSize: 12,
                      marginTop: 2,
                    }}
                  >
                    {item.sub}
                  </div>
                </div>
                <div
                  style={{
                    marginLeft: "auto",
                    color: `${item.color}80`,
                    fontSize: 20,
                    fontWeight: 300,
                  }}
                >
                  ›
                </div>
              </div>
            ))}
          </div>

          {/* India badge */}
          <div className="slide-in" style={{ animationDelay: "320ms" }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 12,
                padding: "11px 20px",
                borderRadius: 100,
                width: "fit-content",
                background:
                  "linear-gradient(135deg, rgba(255,153,0,0.09), rgba(19,136,8,0.09))",
                border: "1px solid rgba(255,153,0,0.2)",
              }}
            >
              <span style={{ fontSize: 22 }}>🇮🇳</span>
              <span
                style={{
                  color: "rgba(255,255,255,0.5)",
                  fontSize: 13,
                  fontWeight: 500,
                  fontFamily: "'Plus Jakarta Sans',sans-serif",
                }}
              >
                Proudly crafted in India
              </span>
              <div
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  background: "#4ade80",
                  boxShadow: "0 0 8px #4ade80",
                  animation: "floatdot 2s ease-in-out infinite",
                }}
              />
            </div>
          </div>
        </div>

        {/* RIGHT – FORM */}
        <div
          className="slide-in"
          style={{
            animationDelay: "150ms",
            borderRadius: 28,
            padding: "44px",
            background:
              "linear-gradient(145deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.02) 100%)",
            border: "1px solid rgba(255,255,255,0.1)",
            backdropFilter: "blur(60px)",
            position: "relative",
            overflow: "hidden",
            boxShadow:
              "0 0 0 1px rgba(255,255,255,0.05), 0 40px 80px rgba(0,0,0,0.5), 0 0 80px rgba(0,229,160,0.06)",
          }}
        >
          {/* Card glows */}
          <div
            style={{
              position: "absolute",
              top: 0,
              right: 0,
              width: 220,
              height: 220,
              pointerEvents: "none",
              background:
                "radial-gradient(circle at top right, rgba(124,58,237,0.14), transparent 60%)",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              width: 200,
              height: 200,
              pointerEvents: "none",
              background:
                "radial-gradient(circle at bottom left, rgba(0,229,160,0.09), transparent 60%)",
            }}
          />

          {/* Decorative rings */}
          <div
            style={{
              position: "absolute",
              top: -60,
              right: -60,
              width: 180,
              height: 180,
              pointerEvents: "none",
              opacity: 0.12,
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: "50%",
                border: "1px solid #00e5a0",
                animation: "spinSlow 22s linear infinite",
              }}
            />
            <div
              style={{
                position: "absolute",
                inset: 20,
                borderRadius: "50%",
                border: "1px dashed #7c3aed",
                animation: "spinRev 16s linear infinite",
              }}
            />
          </div>

          {sent ? (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                padding: "56px 0",
                gap: 24,
                position: "relative",
              }}
            >
              <div
                style={{
                  width: 96,
                  height: 96,
                  borderRadius: "50%",
                  background:
                    "linear-gradient(135deg, rgba(0,229,160,0.2), rgba(0,229,160,0.05))",
                  border: "2px solid rgba(0,229,160,0.4)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 0 40px rgba(0,229,160,0.3)",
                  animation:
                    "successPop 0.6s cubic-bezier(0.34,1.56,0.64,1) forwards",
                }}
              >
                <svg
                  width="44"
                  height="44"
                  fill="none"
                  stroke="#00e5a0"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <div>
                <h3
                  style={{
                    color: "white",
                    fontSize: 28,
                    fontWeight: 800,
                    fontFamily: "'Syne',sans-serif",
                    marginBottom: 8,
                  }}
                >
                  Message sent! 🎉
                </h3>
                <p
                  style={{
                    color: "rgba(255,255,255,0.4)",
                    fontSize: 15,
                    fontFamily: "'Plus Jakarta Sans',sans-serif",
                    lineHeight: 1.7,
                  }}
                >
                  We'll respond within 24 hours with a tailored reply.
                </p>
              </div>
              <button
                onClick={() => setSent(false)}
                style={{
                  padding: "12px 32px",
                  borderRadius: 100,
                  border: "1px solid rgba(0,229,160,0.35)",
                  background: "rgba(0,229,160,0.08)",
                  color: "#00e5a0",
                  fontWeight: 700,
                  fontSize: 13,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  cursor: "pointer",
                  fontFamily: "'Plus Jakarta Sans',sans-serif",
                  transition: "background 0.3s, transform 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = "rgba(0,229,160,0.18)";
                  e.target.style.transform = "scale(1.04)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = "rgba(0,229,160,0.08)";
                  e.target.style.transform = "scale(1)";
                }}
              >
                Send Another →
              </button>
            </div>
          ) : (
            <>
              {/* Form header */}
              <div style={{ marginBottom: 36, position: "relative" }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    marginBottom: 14,
                  }}
                >
                  <span
                    style={{
                      fontSize: 11,
                      color: "#00e5a0",
                      fontWeight: 700,
                      letterSpacing: "0.22em",
                      textTransform: "uppercase",
                    }}
                  >
                    START A PROJECT
                  </span>
                  <div
                    style={{
                      flex: 1,
                      height: 1,
                      background:
                        "linear-gradient(90deg, rgba(0,229,160,0.4), transparent)",
                    }}
                  />
                </div>
                <h2
                  style={{
                    color: "white",
                    fontSize: 28,
                    fontWeight: 800,
                    fontFamily: "'Syne',sans-serif",
                    letterSpacing: "-0.02em",
                    lineHeight: 1.2,
                    marginBottom: 10,
                  }}
                >
                  Tell us what you're
                  <br />
                  working on
                </h2>
                <p
                  style={{
                    color: "rgba(255,255,255,0.35)",
                    fontSize: 13,
                    fontFamily: "'Plus Jakarta Sans',sans-serif",
                    lineHeight: 1.7,
                  }}
                >
                  Every great product starts with a conversation.
                </p>
              </div>

              <form
                onSubmit={submit}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 26,
                  position: "relative",
                }}
              >
                {/* Name */}
                <div>
                  <label
                    style={{
                      display: "block",
                      fontSize: 10,
                      color: "rgba(255,255,255,0.35)",
                      letterSpacing: "0.22em",
                      textTransform: "uppercase",
                      fontWeight: 700,
                      marginBottom: 14,
                      fontFamily: "'Plus Jakarta Sans',sans-serif",
                    }}
                  >
                    Full Name <span style={{ color: "#00e5a0" }}>*</span>
                  </label>
                  <div
                    className={`field-wrap${focused === "name" ? " focused" : ""}`}
                  >
                    <input
                      name="name"
                      type="text"
                      required
                      value={vals.name}
                      onChange={change}
                      placeholder="Your full name"
                      onFocus={() => setFocused("name")}
                      onBlur={() => setFocused(null)}
                    />
                    <div className="line" />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label
                    style={{
                      display: "block",
                      fontSize: 10,
                      color: "rgba(255,255,255,0.35)",
                      letterSpacing: "0.22em",
                      textTransform: "uppercase",
                      fontWeight: 700,
                      marginBottom: 14,
                      fontFamily: "'Plus Jakarta Sans',sans-serif",
                    }}
                  >
                    Work Email <span style={{ color: "#00e5a0" }}>*</span>
                  </label>
                  <div
                    className={`field-wrap${focused === "email" ? " focused" : ""}`}
                  >
                    <input
                      name="email"
                      type="email"
                      required
                      value={vals.email}
                      onChange={change}
                      placeholder="your@company.com"
                      onFocus={() => setFocused("email")}
                      onBlur={() => setFocused(null)}
                    />
                    <div className="line" />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label
                    style={{
                      display: "block",
                      fontSize: 10,
                      color: "rgba(255,255,255,0.35)",
                      letterSpacing: "0.22em",
                      textTransform: "uppercase",
                      fontWeight: 700,
                      marginBottom: 14,
                      fontFamily: "'Plus Jakarta Sans',sans-serif",
                    }}
                  >
                    Project Details <span style={{ color: "#00e5a0" }}>*</span>
                  </label>
                  <div
                    className={`field-wrap${focused === "message" ? " focused" : ""}`}
                  >
                    <textarea
                      name="message"
                      rows={3}
                      required
                      value={vals.message}
                      onChange={change}
                      placeholder="Describe your vision, goals, or questions…"
                      onFocus={() => setFocused("message")}
                      onBlur={() => setFocused(null)}
                    />
                    <div className="line" />
                  </div>
                </div>

                {/* Services */}
                <div>
                  <div
                    style={{
                      fontSize: 10,
                      color: "rgba(255,255,255,0.3)",
                      letterSpacing: "0.22em",
                      textTransform: "uppercase",
                      fontWeight: 700,
                      marginBottom: 14,
                      fontFamily: "'Plus Jakarta Sans',sans-serif",
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                    }}
                  >
                    <span
                      style={{
                        width: 20,
                        height: 1,
                        background: "rgba(255,255,255,0.2)",
                        display: "inline-block",
                      }}
                    />
                    I need help with
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {SERVICES.map((s) => {
                      const on = selected.includes(s);
                      return (
                        <button
                          key={s}
                          type="button"
                          onClick={() => toggle(s)}
                          className="service-chip"
                          style={{
                            padding: "8px 16px",
                            borderRadius: 100,
                            fontSize: 12,
                            cursor: "pointer",
                            fontWeight: on ? 600 : 400,
                            fontFamily: "'Plus Jakarta Sans',sans-serif",
                            border: `1px solid ${on ? "rgba(0,229,160,0.5)" : "rgba(255,255,255,0.1)"}`,
                            background: on
                              ? "linear-gradient(135deg, rgba(0,229,160,0.15), rgba(124,58,237,0.12))"
                              : "rgba(255,255,255,0.04)",
                            color: on ? "#00e5a0" : "rgba(255,255,255,0.4)",
                            boxShadow: on
                              ? "0 0 16px rgba(0,229,160,0.15)"
                              : "none",
                          }}
                        >
                          {on && <span style={{ marginRight: 4 }}>✓</span>}
                          {s}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="btn-main"
                  style={{
                    marginTop: 6,
                    width: "100%",
                    padding: "18px",
                    borderRadius: 16,
                    border: "none",
                    cursor: "pointer",
                    overflow: "hidden",
                    position: "relative",
                    fontFamily: "'Syne',sans-serif",
                    fontWeight: 700,
                    fontSize: 15,
                    letterSpacing: "0.06em",
                    color: "#03050a",
                    background:
                      "linear-gradient(120deg, #00e5a0 0%, #00c9c9 40%, #7c3aed 100%)",
                    backgroundSize: "200% auto",
                    animation: "shimmerBtn 3s linear infinite",
                    boxShadow:
                      "0 0 32px rgba(0,229,160,0.35), 0 8px 32px rgba(0,0,0,0.4)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 10,
                      position: "relative",
                    }}
                  >
                    Send Message
                    <span
                      style={{
                        fontSize: 18,
                        display: "inline-block",
                        transition: "transform 0.3s ease",
                      }}
                    >
                      →
                    </span>
                  </div>
                </button>

                {/* Security note */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 7,
                  }}
                >
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="rgba(255,255,255,0.22)"
                    strokeWidth="2"
                  >
                    <rect x="3" y="11" width="18" height="11" rx="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  <span
                    style={{
                      color: "rgba(255,255,255,0.2)",
                      fontSize: 12,
                      fontFamily: "'Plus Jakarta Sans',sans-serif",
                    }}
                  >
                    End-to-end encrypted · Your data stays private
                  </span>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
