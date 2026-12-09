import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { loadEnvFiles, resolveSyncConfig } from "../src/lib/db/sync";
import { createUidexMcpServer } from "../src/lib/mcp/server";
import { comparePublishedLibraries } from "../src/lib/services/comparison.service";
import {
  getLibraryUsageGuidance,
  getPublishedLibraryByIdentifier,
  searchPublishedLibraries,
} from "../src/lib/services/library.service";
import {
  buildSkillMarkdownFile,
  buildSkillPackageZip,
  getPublishedSkillBySlug,
  queryPublishedSkills,
} from "../src/lib/services/skill.service";

loadEnvFiles();

async function run() {
  console.log("1) Verifying shared library services...");
  const searchRes = await searchPublishedLibraries({ q: "tailwind", limit: 10 });
  assert(searchRes.total >= 1, "Expected published libraries matching 'tailwind'");
  const firstSlug = searchRes.items[0].slug;

  const detail = await getPublishedLibraryByIdentifier(firstSlug);
  assert(
    detail && detail.slug === firstSlug,
    "Expected getPublishedLibraryByIdentifier match"
  );

  const compare = await comparePublishedLibraries(["shadcn-ui", "chakra-ui"]);
  assert(compare.count >= 1, "Expected comparePublishedLibraries results");

  const usage = await getLibraryUsageGuidance(firstSlug, "Dialog");
  assert(usage && usage.officialResources.websiteUrl, "Expected usage guidance");

  console.log("2) Verifying GitHub-backed Design Skills & draft isolation...");
  const skillsRes = await queryPublishedSkills({ limit: 20 });
  assert(
    skillsRes.total >= 8,
    "Expected at least 8 published Design Skills in content/skills/"
  );

  const dashSkill = await getPublishedSkillBySlug("dashboard-design");
  assert(dashSkill, "Expected dashboard-design skill");
  const md = buildSkillMarkdownFile(dashSkill);
  assert(
    md.includes("name: dashboard-design") && md.includes("## When to Use"),
    "Valid SKILL.md format"
  );
  const zip = buildSkillPackageZip(dashSkill);
  assert(zip.subarray(0, 4).toString("hex") === "504b0304", "Valid ZIP signature");

  // Verify draft skill isolation on disk
  const draftSlug = "__test-draft-skill-hidden__";
  const draftDir = path.join(process.cwd(), "content", "skills", draftSlug);
  fs.mkdirSync(draftDir, { recursive: true });
  fs.writeFileSync(
    path.join(draftDir, "SKILL.md"),
    [
      "---",
      `name: ${draftSlug}`,
      'title: "Hidden Draft Skill"',
      'description: "Draft skill must never appear publicly"',
      'whenToUse: "Never publicly visible"',
      "category: dashboard-design",
      'version: "0.0.1"',
      'author: "Test"',
      "license: MIT",
      "status: draft",
      'compatibility: ["Cursor"]',
      'tags: ["draft-only"]',
      "---",
      "",
      "Hidden internal draft instructions for test verification only.",
    ].join("\n"),
    "utf8"
  );

  try {
    const draftLookup = await getPublishedSkillBySlug(draftSlug);
    assert.equal(draftLookup, null, "Draft skill must not be returned publicly");

    console.log("3) Verifying local sync safety guards...");
    const prevLocal = process.env.MONGODB_URI_LOCAL;
    const prevProd = process.env.MONGODB_URI_PRODUCTION;
    process.env.MONGODB_URI_LOCAL = "mongodb+srv://cluster0.example.mongodb.net";
    process.env.MONGODB_URI_PRODUCTION =
      "mongodb+srv://cluster0.example.mongodb.net";
    assert.throws(() => resolveSyncConfig(), /Safety abort/);
    if (prevLocal !== undefined) process.env.MONGODB_URI_LOCAL = prevLocal;
    else delete process.env.MONGODB_URI_LOCAL;
    if (prevProd !== undefined) process.env.MONGODB_URI_PRODUCTION = prevProd;
    else delete process.env.MONGODB_URI_PRODUCTION;

    console.log(
      "4) Verifying MCP Server tools, resources, prompts & Streamable HTTP..."
    );
    const [clientTransport, serverTransport] =
      InMemoryTransport.createLinkedPair();
    const mcpServer = createUidexMcpServer();
    await mcpServer.connect(serverTransport);

    const client = new Client({ name: "uidex-verifier", version: "1.0.0" });
    await client.connect(clientTransport);

    const toolsList = await client.listTools();
    const toolNames = toolsList.tools.map((t) => t.name).sort();
    assert.deepEqual(toolNames, [
      "compare_libraries",
      "get_design_skill",
      "get_library_details",
      "get_library_usage",
      "search_design_skills",
      "search_libraries",
    ]);

    const callSearch = await client.callTool({
      name: "search_libraries",
      arguments: { query: "react", limit: 3 },
    });
    assert(!callSearch.isError, "search_libraries succeeded");

    const callDetails = await client.callTool({
      name: "get_library_details",
      arguments: { slug: "shadcn-ui" },
    });
    assert(!callDetails.isError, "get_library_details succeeded");

    const callMissing = await client.callTool({
      name: "get_library_details",
      arguments: { slug: "__nonexistent_slug__" },
    });
    assert.equal(
      callMissing.isError,
      true,
      "Missing library returns clean tool error"
    );

    const callCompare = await client.callTool({
      name: "compare_libraries",
      arguments: { slugs: ["shadcn-ui", "mantine"] },
    });
    assert(!callCompare.isError, "compare_libraries succeeded");

    const callSkills = await client.callTool({
      name: "search_design_skills",
      arguments: { category: "accessibility" },
    });
    assert(!callSkills.isError, "search_design_skills succeeded");

    const callSkillDetail = await client.callTool({
      name: "get_design_skill",
      arguments: { slug: "accessibility" },
    });
    assert(!callSkillDetail.isError, "get_design_skill succeeded");

    const callDraftSkill = await client.callTool({
      name: "get_design_skill",
      arguments: { slug: draftSlug },
    });
    assert.equal(
      callDraftSkill.isError,
      true,
      "Draft/missing skill returns tool error"
    );

    const callUsage = await client.callTool({
      name: "get_library_usage",
      arguments: { slug: firstSlug, topic: "Dialog" },
    });
    assert(!callUsage.isError, "get_library_usage succeeded");

    const resourcesList = await client.listResources();
    const resourceUris = resourcesList.resources.map((r) => r.uri).sort();
    assert.deepEqual(resourceUris, [
      "uidex://catalog",
      "uidex://categories",
      "uidex://design-skills",
    ]);

    const catalogRes = await client.readResource({ uri: "uidex://catalog" });
    assert(catalogRes.contents.length === 1, "Read uidex://catalog resource");

    const promptsList = await client.listPrompts();
    assert(
      promptsList.prompts.some((p) => p.name === "recommend-ui-stack"),
      "recommend-ui-stack prompt registered"
    );

    const promptRes = await client.getPrompt({
      name: "recommend-ui-stack",
      arguments: { framework: "Next.js", stylingPreference: "Tailwind CSS" },
    });
    assert(
      promptRes.messages.length >= 1,
      "recommend-ui-stack prompt renders messages"
    );

    await client.close();
    await mcpServer.close();

    const httpServer = createUidexMcpServer();
    const httpTransport = new WebStandardStreamableHTTPServerTransport({
      sessionIdGenerator: undefined,
    });
    await httpServer.connect(httpTransport);
    const initReq = new Request("http://localhost:3000/api/mcp", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json, text/event-stream",
      },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 1,
        method: "initialize",
        params: {
          protocolVersion: "2025-03-26",
          capabilities: {},
          clientInfo: { name: "http-smoke", version: "1.0.0" },
        },
      }),
    });
    const initResp = await httpTransport.handleRequest(initReq);
    assert.equal(
      initResp.status,
      200,
      "Streamable HTTP initialize returned 200"
    );
    await httpServer.close();

    console.log("ALL V2 CHECKS PASSED.");
  } finally {
    fs.rmSync(draftDir, { recursive: true, force: true });
  }
}

run()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("VERIFY_V2_FAILED:", err);
    process.exit(1);
  });
