import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";

// The PNG inputs are frames extracted from the existing, owner-supplied recordings.
// Run with `--og-only` to refresh OG & share cards without regenerating video frames.
const ogOnly = process.argv.includes("--og-only");
const input =
  process.argv.slice(2).find(arg => !arg.startsWith("--")) || ".cache/media";
const output = "client/public/assets/projects";
await mkdir(output, { recursive: true });

const items = [
  {
    slug: "finsight",
    frame: 5,
    crop: { left: 0, top: 80, width: 1280, height: 596 },
    title: ["FinSight"],
    label: "90 Tests · 3-Layer RBAC · Hybrid RRF · DuckDB Sandbox",
    color: "#64D8C3",
    time: "49.84s",
  },
  {
    slug: "ai-code-review-agent",
    frame: 5,
    crop: { left: 0, top: 78, width: 1280, height: 594 },
    title: ["AI Code", "Review Agent"],
    label: "690+ Tests · CrewAI Flows · 8 MCP Tools · 15 Slash Cmds",
    color: "#B5A0F3",
    time: "33.2s",
  },
  {
    slug: "factscope-ai",
    frame: 4,
    title: ["Factscope AI"],
    label: "Claim Verification · Search Grounding · Web &amp; Electron",
    color: "#F2C985",
    time: "20.43s",
  },
];

const shareImage = (title, label, color) =>
  Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#090d16"/>
          <stop offset="100%" stop-color="#0f172a"/>
        </linearGradient>
      </defs>
      <rect width="1200" height="630" fill="url(#bg)"/>
      <rect x="775" y="48" width="372" height="534" rx="24" fill="#0c1220" stroke="#24324a" stroke-width="2"/>
      <rect x="812" y="110" width="298" height="104" rx="14" fill="#101829" stroke="${color}" stroke-width="1.5"/>
      <rect x="812" y="256" width="298" height="104" rx="14" fill="#101829" stroke="#2c3b55" stroke-width="1.5"/>
      <rect x="812" y="402" width="298" height="104" rx="14" fill="#101829" stroke="#2c3b55" stroke-width="1.5"/>
      <path d="M961 214V256M961 360V402" stroke="${color}" stroke-width="2"/>
      <g font-family="Arial, sans-serif">
        <text x="70" y="108" font-size="21" letter-spacing="2" fill="${color}">HAMZA ALI // AI ENGINEER (FULL-STACK)</text>
        ${title
          .map(
            (line, i) =>
              `<text x="70" y="${238 + i * 78}" font-size="60" font-weight="700" fill="#F8FAFC">${line}</text>`
          )
          .join("")}
        <text x="70" y="446" font-size="22" fill="#94A3B8">${label}</text>
        <text x="70" y="544" font-size="19" fill="${color}">Deterministic Architecture · Verified Evals · Docker Compose</text>
        <text x="840" y="150" font-size="14" fill="${color}">01 // BOUNDARY</text>
        <text x="840" y="186" font-size="24" font-weight="700" fill="#F8FAFC">Authorize &amp; Shield</text>
        <text x="840" y="296" font-size="14" fill="#94A3B8">02 // GROUNDING</text>
        <text x="840" y="332" font-size="24" font-weight="700" fill="#F8FAFC">Retrieve &amp; Reason</text>
        <text x="840" y="442" font-size="14" fill="#94A3B8">03 // PROOF</text>
        <text x="840" y="478" font-size="24" font-weight="700" fill="#F8FAFC">Verify &amp; Attest</text>
      </g>
    </svg>`
  );

for (const item of items) {
  if (!ogOnly) {
    let frame = sharp(path.join(input, `${item.slug}-${item.frame}.png`));
    if (item.crop) frame = frame.extract(item.crop);
    const normalized = await frame
      .resize(1280, 720, { fit: "contain", background: "#0B1120" })
      .png()
      .toBuffer();
    for (const width of [480, 800, 1280])
      await sharp(normalized)
        .resize(width)
        .webp({ quality: 82 })
        .toFile(`${output}/${item.slug}-${width}.webp`);
  }
  await sharp(shareImage(item.title, item.label, item.color))
    .jpeg({ quality: 90 })
    .toFile(`${output}/${item.slug}-share.jpg`);
  console.log(`${item.slug}: updated share card${ogOnly ? "" : ` + frame at ${item.time}`}`);
}

await sharp(
  shareImage(
    ["AI systems that", "prove their answers."],
    "FastAPI · React · Hybrid RAG · CrewAI Flows · 780+ Tests",
    "#64D8C3"
  )
)
  .jpeg({ quality: 90 })
  .toFile("client/public/assets/og-image.jpg");
console.log("Updated client/public/assets/og-image.jpg");
