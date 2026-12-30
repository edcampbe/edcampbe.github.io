import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { argv } from "node:process";

const file = "Edward_Campbell_Software_Engineer.pdf";
const repo = "edcampbe/resume";
function gh(...args) {
  return execFileSync("gh", ["run", ...args, "--repo", repo], {
    encoding: "utf8",
  }).trim();
}

// A local reviewer can specify a candidate run before the source PR merges.
const run = argv[2] ?? gh("list", "--workflow", "build.yml", "--branch", "main",
  "--status", "success", "--limit", "1", "--json", "databaseId", "--jq", ".[0].databaseId");
if (!/^\d+$/.test(run)) throw new Error("No successful resume build found");

const temp = mkdtempSync(join(tmpdir(), "portfolio-resume-"));
try {
  gh("download", run, "--name", "portfolio-software-engineer", "--dir", temp);
  const pdf = readFileSync(join(temp, file));
  if (pdf.subarray(0, 5).toString() !== "%PDF-" || !pdf.includes("%%EOF")) {
    throw new Error("Invalid resume PDF");
  }
  writeFileSync(new URL("../public/" + file, import.meta.url), pdf);
} finally {
  rmSync(temp, { recursive: true, force: true });
}
