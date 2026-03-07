import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";

const productsList = [
  {
    name: "OpsIQ",
    path: "/products/opsiq",
    icon: "lightbulb",
    desc: "Operational intelligence",
  },
  {
    name: "BatchGenius",
    path: "/products/batchgenius",
    icon: "precision_manufacturing",
    desc: "Batch process optimization",
  },
  {
    name: "IntelliLabs",
    path: "/products/intellilabs",
    icon: "science",
    desc: "Lab automation & insights",
  },
  {
    name: "IntelliAsset",
    path: "/products/intelliasset",
    icon: "inventory_2",
    desc: "Asset lifecycle management",
  },
  {
    name: "EWS",
    path: "/products/ews",
    icon: "warning",
    desc: "Early warning system",
  },
  {
    name: "APQR",
    path: "/products/apqr",
    icon: "fact_check",
    desc: "Quality & compliance",
  },
  {
    name: "PharmIntelAI",
    path: "/products/pharmintel-ai",
    icon: "psychology",
    desc: "Pharma intelligence AI",
  },
  {
    name: "NexAAI",
    path: "/products/nexa-ai",
    icon: "smart_toy",
    desc: "Next-gen AI assistant",
  },
];

const servicesList = [
  {
    name: "Data Migration",
    path: "/services/data-migration",
    icon: "sync_alt",
    desc: "Seamless data transitions",
  },
  {
    name: "Data Engineering",
    path: "/services/data-engineering",
    icon: "hub",
    desc: "Robust data pipelines",
  },
  {
    name: "AI & Machine Learning",
    path: "/services/ai-machine-learning",
    icon: "model_training",
    desc: "Custom ML solutions",
  },
];

const industriesList = [
  { name: "Pharma", path: "/industries/pharma", icon: "medication" },
  {
    name: "Specialty Chemicals",
    path: "/industries/specialty-chemicals",
    icon: "science",
  },
  { name: "FMCG & Food", path: "/industries/fmcg-food", icon: "restaurant" },
  { name: "Manufacturing", path: "/industries/manufacturing", icon: "factory" },
  {
    name: "Healthcare & Life Sciences",
    path: "/industries/healthcare-life-sciences",
    icon: "health_and_safety",
  },
  {
    name: "Financial Services",
    path: "/industries/financial-services",
    icon: "account_balance",
  },
];

/* ─── Dropdown content panels ─── */
function ProductsPanel({ onClose }) {
  return (
    <div style={{ width: 540 }}>
      <div
        style={{
          background: "linear-gradient(135deg,#0f172a,#1e293b)",
          padding: "14px 18px",
          display: "flex",
          alignItems: "center",
          gap: 10,
        }}
      >
        <span
          className="material-symbols-outlined"
          style={{ color: "#94a3b8", fontSize: 18 }}
        >
          apps
        </span>
        <span
          style={{
            color: "white",
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
          }}
        >
          Our Products
        </span>
        <span
          style={{
            marginLeft: "auto",
            background: "rgba(255,255,255,0.1)",
            color: "#94a3b8",
            fontSize: 11,
            fontWeight: 600,
            padding: "2px 10px",
            borderRadius: 20,
          }}
        >
          8 solutions
        </span>
      </div>
      <div
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", padding: 8 }}
      >
        {productsList.map((item, i) => (
          <Link
            key={i}
            to={item.path}
            onClick={onClose}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 11,
              padding: "10px 12px",
              borderRadius: 11,
              textDecoration: "none",
              transition: "background 0.15s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#f8fafc")}
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = "transparent")
            }
          >
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: 9,
                background: "linear-gradient(135deg,#f1f5f9,#e2e8f0)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <span
                className="material-symbols-outlined"
                style={{ fontSize: 17, color: "#475569" }}
              >
                {item.icon}
              </span>
            </div>
            <div>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: "#0f172a",
                  lineHeight: 1.2,
                }}
              >
                {item.name}
              </div>
              <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 2 }}>
                {item.desc}
              </div>
            </div>
          </Link>
        ))}
      </div>
      <div
        style={{
          borderTop: "1px solid #f1f5f9",
          padding: "10px 16px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span style={{ fontSize: 12, color: "#94a3b8" }}>
          Industry-grade AI platforms
        </span>
        <Link
          to="/products"
          onClick={onClose}
          style={{
            fontSize: 12,
            fontWeight: 700,
            color: "#0f172a",
            textDecoration: "none",
            display: "flex",
            alignItems: "center",
            gap: 4,
          }}
        >
          View all{" "}
          <span className="material-symbols-outlined" style={{ fontSize: 14 }}>
            arrow_forward
          </span>
        </Link>
      </div>
    </div>
  );
}

function ServicesPanel({ onClose }) {
  return (
    <div style={{ width: 300 }}>
      <div
        style={{
          background: "linear-gradient(135deg,#0f172a,#1e293b)",
          padding: "14px 18px",
          display: "flex",
          alignItems: "center",
          gap: 10,
        }}
      >
        <span
          className="material-symbols-outlined"
          style={{ color: "#94a3b8", fontSize: 18 }}
        >
          build
        </span>
        <span
          style={{
            color: "white",
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
          }}
        >
          Services
        </span>
      </div>
      <div style={{ padding: 8 }}>
        {servicesList.map((item, i) => (
          <Link
            key={i}
            to={item.path}
            onClick={onClose}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "12px 12px",
              borderRadius: 11,
              textDecoration: "none",
              transition: "background 0.15s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#f8fafc")}
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = "transparent")
            }
          >
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                background: "linear-gradient(135deg,#f1f5f9,#e2e8f0)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <span
                className="material-symbols-outlined"
                style={{ fontSize: 18, color: "#475569" }}
              >
                {item.icon}
              </span>
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#0f172a" }}>
                {item.name}
              </div>
              <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 2 }}>
                {item.desc}
              </div>
            </div>
            <span
              className="material-symbols-outlined"
              style={{ fontSize: 15, color: "#cbd5e1", marginLeft: "auto" }}
            >
              chevron_right
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

function IndustriesPanel({ onClose }) {
  return (
    <div style={{ width: 270 }}>
      <div
        style={{
          background: "linear-gradient(135deg,#0f172a,#1e293b)",
          padding: "14px 18px",
          display: "flex",
          alignItems: "center",
          gap: 10,
        }}
      >
        <span
          className="material-symbols-outlined"
          style={{ color: "#94a3b8", fontSize: 18 }}
        >
          domain
        </span>
        <span
          style={{
            color: "white",
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
          }}
        >
          Industries
        </span>
      </div>
      <div style={{ padding: 8 }}>
        {industriesList.map((item, i) => (
          <Link
            key={i}
            to={item.path}
            onClick={onClose}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 11,
              padding: "10px 12px",
              borderRadius: 11,
              textDecoration: "none",
              transition: "background 0.15s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#f8fafc")}
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = "transparent")
            }
          >
            <span
              className="material-symbols-outlined"
              style={{ fontSize: 18, color: "#64748b" }}
            >
              {item.icon}
            </span>
            <span style={{ fontSize: 13, fontWeight: 600, color: "#1e293b" }}>
              {item.name}
            </span>
            <span
              className="material-symbols-outlined"
              style={{ fontSize: 14, color: "#cbd5e1", marginLeft: "auto" }}
            >
              chevron_right
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

/* ─── Single desktop nav item with optional dropdown ─── */
function DesktopNavItem({ label, to, dropdownContent }) {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef(null);

  const handleEnter = () => {
    clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const handleLeave = () => {
    closeTimer.current = setTimeout(() => setOpen(false), 150);
  };

  if (to) {
    return (
      <Link
        to={to}
        style={{
          fontSize: 14,
          fontWeight: 700,
          color: "#334155",
          textDecoration: "none",
          padding: "6px 2px",
          position: "relative",
          letterSpacing: "-0.01em",
          transition: "color 0.15s",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.color = "#0f172a")}
        onMouseLeave={(e) => (e.currentTarget.style.color = "#334155")}
      >
        {label}
        <span
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            height: 2,
            background: "#0f172a",
            borderRadius: 2,
            width: 0,
            transition: "width 0.25s ease",
          }}
          className="underline-bar"
        />
      </Link>
    );
  }

  return (
    <div
      style={{ position: "relative" }}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      {/* Trigger button */}
      <button
        style={{
          display: "flex",
          alignItems: "center",
          gap: 4,
          fontSize: 14,
          fontWeight: 700,
          color: open ? "#0f172a" : "#334155",
          background: "none",
          border: "none",
          cursor: "pointer",
          padding: "6px 2px",
          letterSpacing: "-0.01em",
          transition: "color 0.15s",
        }}
      >
        {label}
        <span
          className="material-symbols-outlined"
          style={{
            fontSize: 16,
            color: "#94a3b8",
            transition: "transform 0.25s ease",
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
            display: "block",
          }}
        >
          keyboard_arrow_down
        </span>
      </button>

      {/* Dropdown panel */}
      <div
        style={{
          position: "absolute",
          top: "calc(100% + 12px)",
          left: "50%",
          transform: open
            ? "translateX(-50%) translateY(0px)"
            : "translateX(-50%) translateY(-6px)",
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
          transition: "opacity 0.2s ease, transform 0.2s ease",
          zIndex: 1000,
          background: "white",
          borderRadius: 16,
          overflow: "hidden",
          boxShadow:
            "0 20px 60px -10px rgba(15,23,42,0.18), 0 0 0 1px rgba(15,23,42,0.07)",
        }}
      >
        {dropdownContent}
      </div>
    </div>
  );
}

/* ─── Mobile accordion item ─── */
function MobileAccordion({ label, list, expanded, onToggle, onClose }) {
  return (
    <div style={{ marginBottom: 2 }}>
      <button
        onClick={onToggle}
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 14px",
          borderRadius: 12,
          fontSize: 14,
          fontWeight: 700,
          color: expanded ? "#0f172a" : "#1e293b",
          background: expanded ? "#f8fafc" : "transparent",
          border: "none",
          cursor: "pointer",
          textAlign: "left",
          transition: "all 0.15s",
        }}
      >
        {label}
        <span
          className="material-symbols-outlined"
          style={{
            fontSize: 18,
            color: "#94a3b8",
            transform: expanded ? "rotate(180deg)" : "none",
            transition: "transform 0.25s ease",
          }}
        >
          expand_more
        </span>
      </button>

      <div
        style={{
          maxHeight: expanded ? 600 : 0,
          overflow: "hidden",
          transition: "max-height 0.35s cubic-bezier(0.16,1,0.3,1)",
        }}
      >
        <div style={{ paddingLeft: 12, paddingBottom: 6, paddingTop: 2 }}>
          {list.map((item, i) => (
            <Link
              key={i}
              to={item.path}
              onClick={onClose}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "9px 12px",
                borderRadius: 10,
                textDecoration: "none",
                color: "#475569",
                fontSize: 13,
                fontWeight: 600,
                transition: "color 0.15s, background 0.15s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#f1f5f9";
                e.currentTarget.style.color = "#0f172a";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "#475569";
              }}
            >
              <span
                className="material-symbols-outlined"
                style={{ fontSize: 16, color: "#94a3b8" }}
              >
                {item.icon}
              </span>
              {item.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── Main Navbar ─── */
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setMobileExpanded(null);
  }, [location.pathname]);

  const toggleMobile = (key) =>
    setMobileExpanded((p) => (p === key ? null : key));

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200');
        .nav-root * { box-sizing: border-box; }
        .nav-root { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; }
        @keyframes announceShift {
          0%,100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes pillPulse { 0%,100%{opacity:1} 50%{opacity:0.6} }
        .cta-pill {
          background: #0f172a;
          transition: all 0.25s cubic-bezier(0.34,1.56,0.64,1);
        }
        .cta-pill:hover {
          background: #1e293b !important;
          transform: translateY(-2px);
          box-shadow: 0 12px 28px -6px rgba(3, 4, 4, 0.35) !important;
        }
        @media (max-width: 1024px) {
          .desktop-nav, .cta-group { display: none !important; }
          .hamburger-btn { display: flex !important; }
        }
        @media (min-width: 1025px) {
          .hamburger-btn { display: none !important; }
        }
      `}</style>

      {/* ── Main nav ── */}
      <nav
        className="nav-root"
        style={{
          position: "sticky",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 700,
          background: "rgba(245, 246, 247, 0.97)",
          backdropFilter: "blur(20px)",
          borderBottom: `1px solid ${scrolled ? "rgba(15,23,42,0.08)" : "rgba(9, 9, 9, 0.05)"}`,
          boxShadow: scrolled ? "0 4px 24px -4px rgba(15,23,42,0.09)" : "none",
          transition: "all 0.5s ease",
        }}
      >
        <div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex items-center"
          style={{
            height: scrolled ? 60 : 72, // Reduced height per user preference
            transition: "height 0.3s ease",
            gap: 0,
          }}
        >
          {/* Logo */}
          <Link
            to="/"
            style={{
              flexShrink: 0,
              marginRight: 32,
              textDecoration: "none",
              display: "flex",
              alignItems: "center",
            }}
          >
            <img
              src="/logo.png"
              alt="Logo"
              style={{
                height: scrolled ? 60 : 60, // Base height
                width: "auto",
                objectFit: "contain",
                transform: scrolled ? "scale(1.1)" : "scale(1.3)", // Zoom effect
                transformOrigin: "left center",
                transition: "all 0.3s ease",
                display: "block",
              }}
            />
          </Link>

          {/* Desktop nav links */}
          <div
            className="desktop-nav"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 36,
              marginLeft: "auto",
              minWidth: 0,
            }}
          >
            <DesktopNavItem label="Home" to="/" />
            <DesktopNavItem label="About Us" to="/about" />
            <DesktopNavItem
              label="Products"
              dropdownContent={<ProductsPanel onClose={() => {}} />}
            />
            <DesktopNavItem
              label="Services"
              dropdownContent={<ServicesPanel onClose={() => {}} />}
            />
            <DesktopNavItem
              label="Industries"
              dropdownContent={<IndustriesPanel onClose={() => {}} />}
            />
            <DesktopNavItem label="Cases" to="/case-studies" />
          </div>

          {/* CTAs */}
          <div
            className="cta-group"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              marginLeft: 32,
              paddingLeft: 32,
              borderLeft: "1px solid #e2e8f0",
              flexShrink: 0,
            }}
          >
            <Link
              to="/become-partner"
              style={{
                fontSize: 15,
                fontWeight: 700,
                color: "#080809ff",
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: 5,
                transition: "color 0.15s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#0f172a")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#64748b")}
            >
              <span
                className="material-symbols-outlined"
                style={{ fontSize: 18 }}
              >
                handshake
              </span>
              Partner
            </Link>

            <Link
              to="/contact"
              className="cta-pill"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 7,
                padding: "10px 22px",
                borderRadius: 100,
                fontSize: 15,
                fontWeight: 800,
                color: "white",
                textDecoration: "none",
                letterSpacing: "-0.01em",
                boxShadow: "0 4px 16px -4px rgba(15,23,42,0.25)",
              }}
            >
              Let's Talk
              <span
                className="material-symbols-outlined"
                style={{ fontSize: 18 }}
              >
                arrow_forward
              </span>
            </Link>
          </div>

          {/* Hamburger */}
          <button
            className="hamburger-btn"
            onClick={() => setIsOpen(!isOpen)}
            style={{
              flexDirection: "column",
              gap: 5,
              padding: "10px 8px",
              background: "none",
              border: "none",
              cursor: "pointer",
              marginLeft: "auto",
            }}
            aria-label="Toggle menu"
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                style={{
                  display: "block",
                  height: 2,
                  borderRadius: 2,
                  background: "#1e293b",
                  transition: "all 0.3s cubic-bezier(0.34,1.56,0.64,1)",
                  transformOrigin: "center",
                  width: i === 1 ? (isOpen ? 0 : 16) : 22,
                  marginLeft: i === 1 ? (isOpen ? 0 : 3) : 0,
                  opacity: i === 1 && isOpen ? 0 : 1,
                  transform:
                    i === 0 && isOpen
                      ? "rotate(45deg) translate(5px, 5px)"
                      : i === 2 && isOpen
                        ? "rotate(-45deg) translate(5px, -5px)"
                        : "none",
                }}
              />
            ))}
          </button>
        </div>
      </nav>

      {/* ── Mobile overlay ── */}
      <div
        onClick={() => setIsOpen(false)}
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(15,23,42,0.45)",
          backdropFilter: "blur(4px)",
          zIndex: 800,
          opacity: isOpen ? 1 : 0,
          pointerEvents: isOpen ? "auto" : "none",
          transition: "opacity 0.3s ease",
        }}
      />

      {/* ── Mobile drawer ── */}
      <div
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          bottom: 0,
          width: 320,
          maxWidth: "85vw",
          background: "white",
          zIndex: 900,
          transform: isOpen ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.35s cubic-bezier(0.16,1,0.3,1)",
          display: "flex",
          flexDirection: "column",
          boxShadow: "-16px 0 48px -8px rgba(15,23,42,0.18)",
          fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
        }}
      >
        {/* Drawer header */}
        <div
          style={{
            padding: "18px 20px 16px",
            borderBottom: "1px solid #f1f5f9",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <img
            src="/logo.png"
            alt="Logo"
            style={{ height: 32, width: "auto" }}
          />
          <button
            onClick={() => setIsOpen(false)}
            style={{
              width: 34,
              height: 34,
              borderRadius: "50%",
              background: "#f8fafc",
              border: "1px solid #e2e8f0",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
            }}
          >
            <span
              className="material-symbols-outlined"
              style={{ fontSize: 17, color: "#64748b" }}
            >
              close
            </span>
          </button>
        </div>

        {/* Drawer body */}
        <div style={{ flex: 1, overflowY: "auto", padding: "10px 10px" }}>
          {["Home|/", "About Us|/about"].map((s) => {
            const [label, path] = s.split("|");
            return (
              <Link
                key={path}
                onClick={() => setIsOpen(false)}
                to={path}
                style={{
                  display: "block",
                  padding: "12px 14px",
                  borderRadius: 12,
                  fontSize: 14,
                  fontWeight: 700,
                  color: "#1e293b",
                  textDecoration: "none",
                  marginBottom: 2,
                  transition: "background 0.15s",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = "#f8fafc")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = "transparent")
                }
              >
                {label}
              </Link>
            );
          })}

          <MobileAccordion
            label="Products"
            list={productsList}
            expanded={mobileExpanded === "products"}
            onToggle={() => toggleMobile("products")}
            onClose={() => setIsOpen(false)}
          />
          <MobileAccordion
            label="Services"
            list={servicesList}
            expanded={mobileExpanded === "services"}
            onToggle={() => toggleMobile("services")}
            onClose={() => setIsOpen(false)}
          />
          <MobileAccordion
            label="Industries"
            list={industriesList}
            expanded={mobileExpanded === "industries"}
            onToggle={() => toggleMobile("industries")}
            onClose={() => setIsOpen(false)}
          />

          {["Case Studies|/case-studies"].map((s) => {
            const [label, path] = s.split("|");
            return (
              <Link
                key={path}
                onClick={() => setIsOpen(false)}
                to={path}
                style={{
                  display: "block",
                  padding: "12px 14px",
                  borderRadius: 12,
                  fontSize: 14,
                  fontWeight: 700,
                  color: "#1e293b",
                  textDecoration: "none",
                  marginBottom: 2,
                  transition: "background 0.15s",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = "#f8fafc")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = "transparent")
                }
              >
                {label}
              </Link>
            );
          })}
        </div>

        {/* Drawer footer */}
        <div
          style={{
            padding: "14px 14px 24px",
            borderTop: "1px solid #f1f5f9",
            display: "flex",
            flexDirection: "column",
            gap: 10,
          }}
        >
          <Link
            onClick={() => setIsOpen(false)}
            to="/become-partner"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 7,
              padding: "11px",
              borderRadius: 12,
              fontSize: 13,
              fontWeight: 700,
              color: "#475569",
              textDecoration: "none",
              border: "1px solid #e2e8f0",
              background: "#f8fafc",
              transition: "all 0.15s",
            }}
          >
            <span
              className="material-symbols-outlined"
              style={{ fontSize: 15 }}
            >
              handshake
            </span>
            Become a Partner
          </Link>
          <Link
            onClick={() => setIsOpen(false)}
            to="/contact"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              padding: "13px",
              borderRadius: 12,
              fontSize: 14,
              fontWeight: 800,
              color: "white",
              textDecoration: "none",
              background: "#0f172a",
              boxShadow: "0 4px 16px -4px rgba(15,23,42,0.3)",
            }}
          >
            Let's Talk
            <span
              className="material-symbols-outlined"
              style={{ fontSize: 17 }}
            >
              arrow_forward
            </span>
          </Link>
        </div>
      </div>
    </>
  );
};

export default Navbar;
