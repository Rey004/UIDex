import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const META_IMAGE_SIZE = {
  width: 1200,
  height: 630,
};

interface GlobeDot {
  x: number;
  y: number;
  size: number;
  fill: string;
  opacity: number;
}

function buildGlobeDots(): GlobeDot[] {
  const dots: GlobeDot[] = [];
  const totalPoints = 1500;
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const cx = 230;
  const cy = 230;
  const radius = 196;
  const tilt = 0.28;
  const yaw = 0.65;

  for (let i = 0; i < totalPoints; i++) {
    const y = 1 - (i / (totalPoints - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = i * goldenAngle + yaw;

    const x3 = Math.cos(theta) * r;
    const z3 = Math.sin(theta) * r;

    const yRot = y * Math.cos(tilt) - z3 * Math.sin(tilt);
    const zRot = y * Math.sin(tilt) + z3 * Math.cos(tilt);

    if (zRot < -0.05) continue;

    const lat = Math.asin(y);
    const wave =
      0.5 +
      0.34 * Math.sin(lat * 3.6 - theta * 2.4) +
      0.22 * Math.cos(lat * 2.8 + theta * 3.6);
    const intensity = Math.max(0, Math.min(1, wave));
    const ridgeWave = Math.sin(lat * 2.6 - theta * 2.1);

    const depth = (zRot + 0.05) / 1.05;
    const px = cx + x3 * radius;
    const py = cy - yRot * radius;
    const size = 2.0 + depth * 2.4;

    let fill = "#93C5FD";
    if (ridgeWave > 0.28 && intensity > 0.5) {
      fill = "#0B1220";
    } else if (intensity > 0.6) {
      fill = "#2563EB";
    } else if (intensity > 0.36) {
      fill = "#3B82F6";
    }

    dots.push({
      x: Number(px.toFixed(1)),
      y: Number(py.toFixed(1)),
      size: Number(size.toFixed(1)),
      fill,
      opacity: Number((0.22 + depth * 0.75).toFixed(2)),
    });
  }

  return dots;
}

const GLOBE_DOTS = buildGlobeDots();

const FEATURE_PILLS = [
  "Components",
  "Design Systems",
  "Motion",
  "Icons",
  "3D & WebGL",
];

export async function renderUidexMetaImage(): Promise<ImageResponse> {
  const iconBuffer = await readFile(join(process.cwd(), "src/app/icon.png"));
  const iconDataUrl = `data:image/png;base64,${iconBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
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
        {/* Cobalt ambient aura behind the globe */}
        <div
          style={{
            position: "absolute",
            right: "-40px",
            top: "40px",
            width: "560px",
            height: "560px",
            borderRadius: "9999px",
            background:
              "radial-gradient(circle, rgba(37, 99, 235, 0.22) 0%, rgba(147, 197, 253, 0.14) 45%, transparent 72%)",
          }}
        />

        {/* Subtle pixel corner accents */}
        <div
          style={{
            position: "absolute",
            top: "32px",
            right: "36px",
            width: "10px",
            height: "10px",
            borderRadius: "2px",
            backgroundColor: "#2563EB",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "48px",
            right: "54px",
            width: "8px",
            height: "8px",
            borderRadius: "2px",
            backgroundColor: "#0B1220",
          }}
        />

        {/* Left Column: Branding + Value Prop + Short Details */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "670px",
            height: "100%",
          }}
        >
          {/* Top Brand Bar */}
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={iconDataUrl}
              alt="uidex logo"
              width={56}
              height={56}
              style={{ width: "56px", height: "56px" }}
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
                gap: "8px",
                marginLeft: "8px",
                padding: "7px 14px",
                borderRadius: "10px",
                backgroundColor: "#0B1220",
                color: "#FFFFFF",
                fontSize: "13px",
                fontWeight: 700,
                letterSpacing: "0.08em",
              }}
            >
              <span
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "2px",
                  backgroundColor: "#3B82F6",
                }}
              />
              <span>CURATED UI DIRECTORY</span>
            </div>
          </div>

          {/* Main Headline & Short Description */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontSize: "60px",
                fontWeight: 800,
                lineHeight: 1.06,
                letterSpacing: "-0.03em",
                color: "#0B1220",
              }}
            >
              <span>Every UI library,</span>
              <span style={{ color: "#2563EB" }}>indexed in one place.</span>
            </div>
            <p
              style={{
                margin: 0,
                fontSize: "21px",
                lineHeight: 1.45,
                color: "#475569",
                maxWidth: "600px",
              }}
            >
              Discover, filter, and save curated component kits, design systems,
              motion engines, and icon sets with zero setup.
            </p>
          </div>

          {/* Bottom Short Details + Category Pills */}
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              {FEATURE_PILLS.map((label) => (
                <div
                  key={label}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "8px 14px",
                    borderRadius: "10px",
                    border: "1px solid #CBD5E1",
                    backgroundColor: "#FFFFFF",
                    color: "#0B1220",
                    fontSize: "14px",
                    fontWeight: 600,
                  }}
                >
                  <span
                    style={{
                      width: "7px",
                      height: "7px",
                      borderRadius: "2px",
                      backgroundColor: "#2563EB",
                    }}
                  />
                  <span>{label}</span>
                </div>
              ))}
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "16px",
                fontSize: "14px",
                fontWeight: 600,
                color: "#64748B",
              }}
            >
              <span>36+ Indexed Libraries</span>
              <span style={{ color: "#CBD5E1" }}>|</span>
              <span>Filter by Stack & Pricing</span>
              <span style={{ color: "#CBD5E1" }}>|</span>
              <span>Account-Free Bookmarks</span>
            </div>
          </div>
        </div>

        {/* Right Column: Digital Pixel Halftone Globe */}
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            width: "440px",
            height: "100%",
          }}
        >
          <svg
            width="440"
            height="440"
            viewBox="0 0 460 460"
            style={{ width: "430px", height: "430px" }}
          >
            <circle
              cx="230"
              cy="230"
              r="198"
              fill="rgba(239, 246, 255, 0.55)"
              stroke="rgba(37, 99, 235, 0.14)"
              strokeWidth="1.5"
            />
            {GLOBE_DOTS.map((dot, idx) => (
              <rect
                key={idx}
                x={dot.x - dot.size / 2}
                y={dot.y - dot.size / 2}
                width={dot.size}
                height={dot.size}
                rx="1.2"
                fill={dot.fill}
                opacity={dot.opacity}
              />
            ))}
          </svg>

          {/* Status pill at bottom of globe */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              marginTop: "-22px",
              padding: "9px 18px",
              borderRadius: "12px",
              backgroundColor: "#0B1220",
              border: "1px solid #1E293B",
              color: "#FFFFFF",
              fontSize: "14px",
              fontWeight: 600,
              boxShadow: "0 12px 24px -8px rgba(11, 18, 32, 0.35)",
            }}
          >
            <span
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "2px",
                backgroundColor: "#3B82F6",
              }}
            />
            <span style={{ color: "#E2E8F0" }}>Global UI Index</span>
            <span style={{ color: "#475569" }}>|</span>
            <span style={{ color: "#60A5FA" }}>uidex</span>
          </div>
        </div>
      </div>
    ),
    {
      ...META_IMAGE_SIZE,
    }
  );
}
