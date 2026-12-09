import { ImageResponse } from "next/og";
import { UIDEX_ICON_DATA_URL } from "@/lib/og/uidex-icon-data";

export const META_IMAGE_SIZE = {
  width: 1200,
  height: 630,
};

const PILLARS = [
  { label: "Libraries", tag: "UI Kits & Inspiration" },
  { label: "Skills", tag: "SKILL.md Rules" },
  { label: "MCP", tag: "Use libraries & skills in your codebase" },
];

export async function renderUidexMetaImage(): Promise<ImageResponse> {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          position: "relative",
          backgroundColor: "#FAFBFD",
          backgroundImage:
            "linear-gradient(to right, rgba(15, 23, 42, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(15, 23, 42, 0.045) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          padding: "48px 56px",
          fontFamily: "sans-serif",
          overflow: "hidden",
        }}
      >
        {/* Cobalt ambient aura behind UI mockups */}
        <div
          style={{
            position: "absolute",
            right: "-20px",
            top: "30px",
            width: "620px",
            height: "620px",
            borderRadius: "9999px",
            background:
              "radial-gradient(circle, rgba(37, 99, 235, 0.22) 0%, rgba(147, 197, 253, 0.14) 48%, transparent 72%)",
          }}
        />

        {/* Subtle pixel accents */}
        <div
          style={{
            position: "absolute",
            top: "28px",
            right: "34px",
            width: "10px",
            height: "10px",
            borderRadius: "2px",
            backgroundColor: "#2563EB",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "44px",
            right: "52px",
            width: "7px",
            height: "7px",
            borderRadius: "2px",
            backgroundColor: "#0B1220",
          }}
        />

        {/* Left Column: Logo, Minimal Headline, 3 Pillars */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "465px",
            height: "100%",
          }}
        >
          {/* Top Brand Bar */}
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={UIDEX_ICON_DATA_URL}
              alt="uidex logo"
              width={54}
              height={54}
              style={{ width: "54px", height: "54px" }}
            />
            <span
              style={{
                fontSize: "40px",
                fontWeight: 800,
                letterSpacing: "-0.03em",
                color: "#0B1220",
              }}
            >
              uidex
            </span>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "7px",
                marginLeft: "6px",
                padding: "6px 12px",
                borderRadius: "9px",
                backgroundColor: "#0B1220",
                color: "#FFFFFF",
                fontSize: "13px",
                fontWeight: 700,
              }}
            >
              <span
                style={{
                  width: "7px",
                  height: "7px",
                  borderRadius: "2px",
                  backgroundColor: "#3B82F6",
                }}
              />
              <span>uidex.site</span>
            </div>
          </div>

          {/* Main Minimal Headline */}
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontSize: "58px",
                fontWeight: 800,
                lineHeight: 1.05,
                letterSpacing: "-0.03em",
                color: "#0B1220",
              }}
            >
              <span>Discover UI,</span>
              <span style={{ color: "#2563EB" }}>made simple.</span>
            </div>
            <p
              style={{
                margin: 0,
                fontSize: "19px",
                lineHeight: 1.45,
                color: "#475569",
              }}
            >
              Access libraries and design skills directly in your codebase via MCP.
            </p>
          </div>

          {/* Clean 3 Offerings Stack */}
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {PILLARS.map((item) => (
              <div
                key={item.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "10px 14px",
                  borderRadius: "12px",
                  border: "1px solid #E2E8F0",
                  backgroundColor: "#FFFFFF",
                  boxShadow: "0 4px 12px -6px rgba(11, 18, 32, 0.08)",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span
                    style={{
                      width: "8px",
                      height: "8px",
                      borderRadius: "2px",
                      backgroundColor: "#2563EB",
                    }}
                  />
                  <span
                    style={{
                      fontSize: "16px",
                      fontWeight: 700,
                      color: "#0B1220",
                    }}
                  >
                    {item.label}
                  </span>
                </div>
                <span
                  style={{
                    fontSize: "12px",
                    fontWeight: 600,
                    color: "#2563EB",
                    backgroundColor: "#EFF6FF",
                    padding: "4px 10px",
                    borderRadius: "8px",
                  }}
                >
                  {item.tag}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Desktop Website + Overlapping Mobile UI Mockups */}
        <div
          style={{
            position: "relative",
            display: "flex",
            width: "595px",
            height: "510px",
          }}
        >
          {/* Desktop Browser Mockup */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              width: "515px",
              height: "396px",
              borderRadius: "20px",
              border: "1px solid #CBD5E1",
              backgroundColor: "#FFFFFF",
              boxShadow: "0 24px 56px -16px rgba(11, 18, 32, 0.22)",
              overflow: "hidden",
              marginTop: "16px",
            }}
          >
            {/* Browser Chrome */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "11px 16px",
                borderBottom: "1px solid #F1F5F9",
                backgroundColor: "#F8FAFC",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <span
                  style={{
                    width: "9px",
                    height: "9px",
                    borderRadius: "9999px",
                    backgroundColor: "#CBD5E1",
                  }}
                />
                <span
                  style={{
                    width: "9px",
                    height: "9px",
                    borderRadius: "9999px",
                    backgroundColor: "#CBD5E1",
                  }}
                />
                <span
                  style={{
                    width: "9px",
                    height: "9px",
                    borderRadius: "9999px",
                    backgroundColor: "#2563EB",
                  }}
                />
              </div>
              <div
                style={{
                  display: "flex",
                  padding: "4px 14px",
                  borderRadius: "8px",
                  backgroundColor: "#FFFFFF",
                  border: "1px solid #E2E8F0",
                  fontSize: "11px",
                  fontWeight: 600,
                  color: "#64748B",
                }}
              >
                uidex.site/explore
              </div>
              <div style={{ width: "36px", display: "flex" }} />
            </div>

            {/* Mini Website Interior */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                padding: "16px 18px",
                gap: "14px",
                backgroundColor: "#FAFBFD",
                flex: 1,
              }}
            >
              {/* Mini Navbar */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <span
                    style={{
                      width: "16px",
                      height: "16px",
                      borderRadius: "4px",
                      backgroundColor: "#2563EB",
                    }}
                  />
                  <span
                    style={{
                      fontSize: "14px",
                      fontWeight: 800,
                      color: "#0B1220",
                    }}
                  >
                    uidex
                  </span>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                    padding: "4px 6px",
                    borderRadius: "10px",
                    backgroundColor: "#0B1220",
                  }}
                >
                  <span
                    style={{
                      fontSize: "10px",
                      fontWeight: 600,
                      color: "#FFFFFF",
                      backgroundColor: "#2563EB",
                      padding: "3px 8px",
                      borderRadius: "6px",
                    }}
                  >
                    Libraries
                  </span>
                  <span style={{ fontSize: "10px", color: "#CBD5E1", padding: "3px 7px" }}>
                    Skills
                  </span>
                  <span style={{ fontSize: "10px", color: "#CBD5E1", padding: "3px 7px" }}>
                    MCP
                  </span>
                </div>
              </div>

              {/* Mini Search Pill */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "7px 12px",
                  borderRadius: "9999px",
                  backgroundColor: "#FFFFFF",
                  border: "1px solid #CBD5E1",
                }}
              >
                <span style={{ fontSize: "11px", color: "#64748B" }}>
                  Search UI kits, design skills, frameworks...
                </span>
                <span
                  style={{
                    width: "20px",
                    height: "20px",
                    borderRadius: "9999px",
                    backgroundColor: "#2563EB",
                    display: "flex",
                  }}
                />
              </div>

              {/* 3 Rich UI Preview Cards */}
              <div style={{ display: "flex", gap: "12px", flex: 1 }}>
                {/* Card 1: Component Kit with mini UI preview */}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    flex: 1,
                    borderRadius: "12px",
                    border: "1px solid #E2E8F0",
                    backgroundColor: "#FFFFFF",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "92px",
                      background: "linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 100%)",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      padding: "10px",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ width: "34px", height: "12px", borderRadius: "4px", backgroundColor: "#FFFFFF" }} />
                      <span style={{ fontSize: "8px", fontWeight: 700, color: "#1D4ED8", backgroundColor: "#FFFFFF", padding: "2px 6px", borderRadius: "4px" }}>
                        UI KIT
                      </span>
                    </div>
                    {/* Mini button & toggle UI */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "7px 8px",
                        borderRadius: "8px",
                        backgroundColor: "#FFFFFF",
                        border: "1px solid #BFDBFE",
                      }}
                    >
                      <span style={{ fontSize: "9px", fontWeight: 700, color: "#0B1220" }}>Deploy</span>
                      <span style={{ width: "22px", height: "12px", borderRadius: "9999px", backgroundColor: "#2563EB" }} />
                    </div>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "4px", padding: "10px" }}>
                    <span style={{ fontSize: "12px", fontWeight: 700, color: "#0B1220" }}>shadcn/ui</span>
                    <span style={{ fontSize: "9px", color: "#64748B" }}>React · Tailwind</span>
                    <span style={{ marginTop: "4px", alignSelf: "flex-start", fontSize: "8px", fontWeight: 600, color: "#2563EB", backgroundColor: "#EFF6FF", padding: "2px 6px", borderRadius: "4px" }}>
                      Components
                    </span>
                  </div>
                </div>

                {/* Card 2: Dark SKILL.md Dashboard Blueprint */}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    flex: 1,
                    borderRadius: "12px",
                    border: "1px solid #E2E8F0",
                    backgroundColor: "#FFFFFF",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "92px",
                      background: "linear-gradient(135deg, #0B1220 0%, #172554 100%)",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      padding: "10px",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span
                        style={{
                          fontSize: "8px",
                          fontWeight: 700,
                          color: "#60A5FA",
                          border: "1px solid rgba(59,130,246,0.45)",
                          padding: "2px 6px",
                          borderRadius: "4px",
                        }}
                      >
                        SKILL.md
                      </span>
                      <span style={{ fontSize: "8px", color: "#94A3B8" }}>v1.0</span>
                    </div>
                    {/* Mini bar-chart dashboard visual */}
                    <div style={{ display: "flex", alignItems: "flex-end", gap: "5px", height: "34px", paddingTop: "6px" }}>
                      <span style={{ flex: 1, height: "14px", borderRadius: "2px", backgroundColor: "#1E40AF" }} />
                      <span style={{ flex: 1, height: "26px", borderRadius: "2px", backgroundColor: "#3B82F6" }} />
                      <span style={{ flex: 1, height: "19px", borderRadius: "2px", backgroundColor: "#2563EB" }} />
                      <span style={{ flex: 1, height: "32px", borderRadius: "2px", backgroundColor: "#60A5FA" }} />
                      <span style={{ flex: 1, height: "22px", borderRadius: "2px", backgroundColor: "#3B82F6" }} />
                    </div>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "4px", padding: "10px" }}>
                    <span style={{ fontSize: "12px", fontWeight: 700, color: "#0B1220" }}>Dashboard UI</span>
                    <span style={{ fontSize: "9px", color: "#64748B" }}>Agent Rules Pack</span>
                    <span style={{ marginTop: "4px", alignSelf: "flex-start", fontSize: "8px", fontWeight: 600, color: "#1E293B", backgroundColor: "#F1F5F9", padding: "2px 6px", borderRadius: "4px" }}>
                      Design Skill
                    </span>
                  </div>
                </div>

                {/* Card 3: Motion Kit with curve */}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    flex: 1,
                    borderRadius: "12px",
                    border: "1px solid #E2E8F0",
                    backgroundColor: "#FFFFFF",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "92px",
                      background: "linear-gradient(135deg, #0F172A 0%, #1E3A8A 100%)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      padding: "10px",
                    }}
                  >
                    <svg viewBox="0 0 80 42" width="90" height="46">
                      <path
                        d="M6 34 C 24 34, 30 8, 74 8"
                        fill="none"
                        stroke="#60A5FA"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                      <circle cx="6" cy="34" r="4" fill="#2563EB" />
                      <circle cx="74" cy="8" r="4" fill="#FFFFFF" />
                    </svg>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "4px", padding: "10px" }}>
                    <span style={{ fontSize: "12px", fontWeight: 700, color: "#0B1220" }}>Motion Kit</span>
                    <span style={{ fontSize: "9px", color: "#64748B" }}>Physics Springs</span>
                    <span style={{ marginTop: "4px", alignSelf: "flex-start", fontSize: "8px", fontWeight: 600, color: "#2563EB", backgroundColor: "#EFF6FF", padding: "2px 6px", borderRadius: "4px" }}>
                      Animation
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Phone UI Mockup (overlapping bottom-right) */}
          <div
            style={{
              position: "absolute",
              right: "0px",
              bottom: "4px",
              display: "flex",
              flexDirection: "column",
              width: "198px",
              height: "372px",
              borderRadius: "28px",
              border: "5px solid #0B1220",
              backgroundColor: "#FAFBFD",
              boxShadow: "0 24px 48px -12px rgba(11, 18, 32, 0.38)",
              overflow: "hidden",
            }}
          >
            {/* Dynamic Island */}
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                paddingTop: "8px",
                paddingBottom: "8px",
                backgroundColor: "#FFFFFF",
              }}
            >
              <span
                style={{
                  width: "54px",
                  height: "12px",
                  borderRadius: "9999px",
                  backgroundColor: "#0B1220",
                }}
              />
            </div>

            {/* Mobile Header */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "5px 12px 9px",
                backgroundColor: "#FFFFFF",
                borderBottom: "1px solid #F1F5F9",
              }}
            >
              <span style={{ fontSize: "13px", fontWeight: 800, color: "#0B1220" }}>
                uidex
              </span>
              <div style={{ display: "flex", gap: "4px" }}>
                <span
                  style={{
                    width: "18px",
                    height: "18px",
                    borderRadius: "5px",
                    backgroundColor: "#0B1220",
                  }}
                />
                <span
                  style={{
                    width: "18px",
                    height: "18px",
                    borderRadius: "5px",
                    backgroundColor: "#2563EB",
                  }}
                />
              </div>
            </div>

            {/* Mobile Content */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                padding: "11px",
                flex: 1,
              }}
            >
              {/* Mobile Search Pill */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "6px 8px",
                  borderRadius: "9999px",
                  backgroundColor: "#FFFFFF",
                  border: "1px solid #CBD5E1",
                }}
              >
                <span style={{ fontSize: "9px", color: "#64748B" }}>Search UI &amp; skills...</span>
                <span
                  style={{
                    width: "14px",
                    height: "14px",
                    borderRadius: "9999px",
                    backgroundColor: "#2563EB",
                  }}
                />
              </div>

              {/* 2-Column Mobile Cards with Real Visuals */}
              <div style={{ display: "flex", gap: "8px" }}>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    flex: 1,
                    borderRadius: "10px",
                    border: "1px solid #E2E8F0",
                    backgroundColor: "#FFFFFF",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "44px",
                      background: "linear-gradient(135deg, #2563EB 0%, #60A5FA 100%)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <span
                      style={{
                        width: "18px",
                        height: "18px",
                        borderRadius: "6px",
                        backgroundColor: "rgba(255,255,255,0.92)",
                      }}
                    />
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", padding: "6px", gap: "2px" }}>
                    <span style={{ fontSize: "9px", fontWeight: 700, color: "#0B1220" }}>React Bits</span>
                    <span style={{ fontSize: "7.5px", color: "#64748B" }}>Motion</span>
                  </div>
                </div>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    flex: 1,
                    borderRadius: "10px",
                    border: "1px solid #E2E8F0",
                    backgroundColor: "#FFFFFF",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "44px",
                      backgroundColor: "#0B1220",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <span style={{ fontSize: "13px", fontWeight: 800, color: "#FFFFFF" }}>Aa</span>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", padding: "6px", gap: "2px" }}>
                    <span style={{ fontSize: "9px", fontWeight: 700, color: "#0B1220" }}>Typography</span>
                    <span style={{ fontSize: "7.5px", color: "#2563EB", fontWeight: 600 }}>SKILL.md</span>
                  </div>
                </div>
              </div>

              {/* Mobile MCP Terminal Card */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "4px",
                  borderRadius: "10px",
                  backgroundColor: "#0B1220",
                  padding: "9px",
                  color: "#FFFFFF",
                }}
              >
                <span style={{ fontSize: "8.5px", fontWeight: 700, color: "#60A5FA" }}>
                  UIDEX MCP · Connected
                </span>
                <span style={{ fontSize: "8px", color: "#CBD5E1" }}>
                  &gt; search_libraries(&ldquo;ui&rdquo;)
                </span>
                <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                  <span
                    style={{
                      width: "6px",
                      height: "6px",
                      borderRadius: "9999px",
                      backgroundColor: "#34D399",
                    }}
                  />
                  <span style={{ fontSize: "8px", color: "#34D399" }}>
                    Ready in codebase
                  </span>
                </div>
              </div>

              {/* Floating Controls Chip */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  marginTop: "auto",
                }}
              >
                <span
                  style={{
                    padding: "5px 10px",
                    borderRadius: "9px",
                    backgroundColor: "#0B1220",
                    color: "#FFFFFF",
                    fontSize: "9px",
                    fontWeight: 700,
                    boxShadow: "2px 2px 0 0 #2563EB",
                  }}
                >
                  Controls
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...META_IMAGE_SIZE,
    }
  );
}
