#!/usr/bin/env node
// Refreshes the block between the START/END markers in README.md from PUBLIC data only:
//   - korantix.io: liveness of the public health endpoint (up or degraded; nothing else is published).
// Zero dependencies (Node >= 20, global fetch). Writes README.md only when the status changed or the date is a
// week old, so the scheduled workflow does not commit on every run.
import { readFile, writeFile } from "node:fs/promises";

const USER = process.env.PROFILE_USER || "UmutBecan";
const README = process.env.README_PATH || "README.md";
const HEALTH_URL = process.env.HEALTH_URL || "https://korantix.io/api/health";
const START = "<!-- START_DYNAMIC_PORTFOLIO -->";
const END = "<!-- END_DYNAMIC_PORTFOLIO -->";
const STAMP = /^_Last refreshed: (\d{4}-\d{2}-\d{2}) (\d{2}:\d{2}) UTC.*_$/m;
const MAX_STAMP_AGE_MS = 7 * 864e5; // Refresh the date weekly even when the status is the same.

async function health() {
  // No response time in the text: it changes on every run and would create a commit every six hours.
  try {
    const res = await fetch(HEALTH_URL, { signal: AbortSignal.timeout(10_000), headers: { "user-agent": `${USER}-profile-sync` } });
    return res.ok ? "operational" : "degraded";
  } catch {
    return "not reachable from GitHub Actions at the last check";
  }
}

async function build() {
  return `korantix.io status: ${await health()}`;
}

const readme = await readFile(README, "utf8");
const a = readme.indexOf(START);
const b = readme.indexOf(END);
if (a < 0 || b < a) throw new Error(`Markers ${START} / ${END} not found in ${README}`);

const body = await build();
const current = readme.slice(a + START.length, b).replace(STAMP, "").trim();
const seen = readme.slice(a, b).match(STAMP);
const stampAge = seen ? Date.now() - Date.parse(`${seen[1]}T${seen[2]}Z`) : Infinity;
if (current === body.trim() && stampAge < MAX_STAMP_AGE_MS) {
  console.log("profile: no change");
} else {
  const stamp = `_Last refreshed: ${new Date().toISOString().slice(0, 16).replace("T", " ")} UTC · public data only · [how](scripts/sync-profile.mjs)_`;
  const next = `${readme.slice(0, a + START.length)}\n${body}\n\n${stamp}\n${readme.slice(b)}`;
  await writeFile(README, next);
  console.log("profile: README updated");
}
