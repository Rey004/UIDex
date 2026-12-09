import fs from "node:fs";
import path from "node:path";
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

function loadEnvFiles() {
  for (const name of [".env.local", ".env"]) {
    const envPath = path.resolve(process.cwd(), name);
    if (!fs.existsSync(envPath)) continue;
    const content = fs.readFileSync(envPath, "utf8");
    for (const line of content.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eqIndex = trimmed.indexOf("=");
      if (eqIndex === -1) continue;
      const key = trimmed.slice(0, eqIndex).trim();
      const val = trimmed.slice(eqIndex + 1).trim().replace(/^["']|["']$/g, "");
      if (!process.env[key]) {
        process.env[key] = val;
      }
    }
  }
}

loadEnvFiles();

async function main() {
  const targetUrl = process.argv[2];
  if (!targetUrl) {
    console.error("Usage: npm run ingest -- <https://library-url.dev>");
    process.exit(1);
  }

  const { fetchAndExtractMetadata } = await import("../src/lib/extractor/metadata");
  const { createLibrary, findDuplicateLibraryByUrl } = await import(
    "../src/lib/db/libraries"
  );

  console.log(`\nExtracting metadata from ${targetUrl}...`);
  const meta = await fetchAndExtractMetadata(targetUrl);
  const duplicate = await findDuplicateLibraryByUrl(meta.finalUrl);

  console.log("\n--- Extracted Metadata ---");
  console.log("Final URL:     ", meta.finalUrl);
  console.log("Normalized:    ", meta.normalizedUrl);
  console.log("Name:          ", meta.name);
  console.log("Suggested Slug:", meta.suggestedSlug);
  console.log("Description:   ", meta.description || "(none)");
  console.log("OG Image:      ", meta.ogImageUrl || "(none)");
  console.log("Twitter Image: ", meta.twitterImageUrl || "(none)");
  console.log("Logo/Favicon:  ", meta.logoUrl || "(none)");
  console.log("Docs URL:      ", meta.docsUrl || "(none)");
  console.log("GitHub URL:    ", meta.githubUrl || "(none)");

  if (duplicate) {
    console.log(
      `\n[DUPLICATE DETECTED] Already listed as "${duplicate.name}" (/libraries/${duplicate.slug})`
    );
    process.exit(0);
  }

  const rl = readline.createInterface({ input, output });
  try {
    const confirm = await rl.question("\nPublish this library to MongoDB? (y/N): ");
    if (confirm.trim().toLowerCase() !== "y") {
      console.log("Cancelled without publishing.");
      return;
    }

    const name = (await rl.question(`Name [${meta.name}]: `)).trim() || meta.name;
    const slug =
      (await rl.question(`Slug [${meta.suggestedSlug}]: `)).trim() ||
      meta.suggestedSlug;
    const tagline =
      (await rl.question("Short tagline: ")).trim() ||
      meta.description.slice(0, 120) ||
      `${name} UI library`;
    const description =
      (
        await rl.question(
          `Description [${meta.description.slice(0, 80)}...]: `
        )
      ).trim() ||
      meta.description ||
      tagline;
    const categoriesRaw =
      (
        await rl.question(
          "Categories (comma-separated, e.g. ui-components,design-systems) [ui-components]: "
        )
      ).trim() || "ui-components";
    const frameworksRaw =
      (
        await rl.question("Frameworks (comma-separated) [React,Next.js]: ")
      ).trim() || "React";
    const stylingRaw =
      (
        await rl.question("Styling (comma-separated) [Tailwind CSS]: ")
      ).trim() || "Tailwind CSS";
    const pricingInput =
      (await rl.question("Pricing (free/freemium/paid) [free]: ")).trim() ||
      "free";
    const pricing =
      pricingInput === "freemium" || pricingInput === "paid"
        ? pricingInput
        : "free";

    const created = await createLibrary({
      name,
      slug,
      tagline,
      description,
      websiteUrl: meta.finalUrl,
      docsUrl: meta.docsUrl,
      githubUrl: meta.githubUrl,
      ogImageUrl: meta.ogImageUrl,
      twitterImageUrl: meta.twitterImageUrl,
      logoUrl: meta.logoUrl,
      categories: categoriesRaw.split(",").map((s) => s.trim()).filter(Boolean),
      frameworks: frameworksRaw.split(",").map((s) => s.trim()).filter(Boolean),
      styling: stylingRaw.split(",").map((s) => s.trim()).filter(Boolean),
      pricing,
      license: pricing === "free" ? "MIT" : null,
      features: [],
      featured: false,
      status: "published",
      placementTier: "standard",
    });

    console.log(`\nPublished! /libraries/${created.slug}`);
  } finally {
    rl.close();
  }
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("Ingestion failed:", err);
    process.exit(1);
  });
