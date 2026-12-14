import { ImageResponse } from "takumi-js/response";
import { profile } from "@/data/portfolio";
import { footerFire as fire } from "@/lib/ascii-fire";
import geistMono from "@/styles/fonts/GeistMono-Regular.woff2?inline";
import openRundeMedium from "@/styles/fonts/OpenRunde-Medium.woff2?inline";
import openRundeRegular from "@/styles/fonts/OpenRunde-Regular.woff2?inline";
import sourceSerif from "@/styles/fonts/source-serif-4-latin.woff2?inline";

const INK = "#16150f";
const MUTED = "#6b6a62";
const PAPER = "#f7f6f2";
const EMBER = "#a19e94";
const isDev = import.meta.env.MODE === "development";

/** Decodes the data URL Vite emits for `?inline` assets into raw font bytes. */
function dataUrlToBytes(dataUrl: string) {
  const base64 = dataUrl.slice(dataUrl.indexOf(",") + 1);
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

const fonts = [
  {
    name: "Open Runde",
    weight: 400,
    data: () => dataUrlToBytes(openRundeRegular),
  },
  {
    name: "Open Runde",
    weight: 500,
    data: () => dataUrlToBytes(openRundeMedium),
  },
  {
    name: "Source Serif 4",
    weight: 400,
    data: () => dataUrlToBytes(sourceSerif),
  },
  {
    name: "Geist Mono",
    weight: 400,
    data: () => dataUrlToBytes(geistMono),
  },
];

const stats = [
  "worked with 5+ startups and companies",
  "shipped with 10+ clients",
  "reached 10M+ people",
];

function ProfileOg() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        backgroundColor: PAPER,
        color: INK,
        fontFamily: '"Open Runde"',
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: "40px",
          padding: "72px 72px 0",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <h1
            style={{
              fontFamily: '"Source Serif 4"',
              fontSize: "26px",
              fontWeight: 400,
              lineHeight: 1,
              letterSpacing: "-0.02em",
              margin: 0,
            }}
          >
            {profile.name}
          </h1>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "24px",
              marginTop: "36px",
              fontSize: "25px",
              lineHeight: 1.5,
              color: MUTED,
            }}
          >
            {stats.map((stat) => (
              <span key={stat}>{stat}</span>
            ))}
          </div>
        </div>
        <p
          style={{
            fontSize: "24px",
            fontWeight: 500,
            lineHeight: 1,
            letterSpacing: "-0.01em",
            margin: 0,
            whiteSpace: "nowrap",
          }}
        >
          Leader | Engineer | Researcher
        </p>
      </div>

      <pre
        style={{
          margin: 0,
          marginTop: "auto",
          width: "100%",
          fontFamily: '"Geist Mono"',
          fontSize: "12px",
          lineHeight: "12.5px",
          color: EMBER,
          whiteSpace: "pre",
          overflow: "hidden",
        }}
      >
        {fire}
      </pre>
    </div>
  );
}

export function renderProfileOg() {
  return new ImageResponse(<ProfileOg />, {
    width: 1200,
    height: 630,
    format: "png",
    fonts,
    headers: {
      // Long-lived only in production; in dev keep edits visible on refresh.
      "cache-control": isDev
        ? "no-store"
        : "public, max-age=3600, s-maxage=86400",
    },
  });
}
