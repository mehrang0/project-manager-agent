import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pmRules } from "./templates/rules.js";

const USER_START = "<!-- CLAUDE-PM:USER-RULES:START -->";
const USER_END = "<!-- CLAUDE-PM:USER-RULES:END -->";
const AGENT_START = "<!-- CLAUDE-PM:AGENT-RULES:START -->";
const AGENT_END = "<!-- CLAUDE-PM:AGENT-RULES:END -->";

export interface MergeResult {
  hadExisting: boolean;
  userRulesPreserved: boolean;
}

/**
 * Reads existing CLAUDE.md, wraps user content in markers,
 * and injects (or updates) the PM agent rules section.
 */
export function mergeCLAUDEmd(projectRoot: string): MergeResult {
  const claudePath = join(projectRoot, "CLAUDE.md");
  const rules = pmRules();

  // No existing file — create fresh
  if (!existsSync(claudePath)) {
    const content = [
      USER_START,
      "",
      USER_END,
      "",
      AGENT_START,
      rules,
      AGENT_END,
      "",
    ].join("\n");

    writeFileSync(claudePath, content, "utf-8");
    return { hadExisting: false, userRulesPreserved: false };
  }

  // Existing file — read and merge
  const existing = readFileSync(claudePath, "utf-8");

  // Already managed by claude-pm — update agent rules only
  if (existing.includes(AGENT_START)) {
    const before = existing.substring(
      0,
      existing.indexOf(AGENT_START) + AGENT_START.length
    );
    const after = existing.substring(existing.indexOf(AGENT_END));
    const updated = before + "\n" + rules + "\n" + after;
    writeFileSync(claudePath, updated, "utf-8");
    return { hadExisting: true, userRulesPreserved: true };
  }

  // Existing file not yet managed — wrap user content, append agent rules
  const content = [
    USER_START,
    existing.trim(),
    USER_END,
    "",
    AGENT_START,
    rules,
    AGENT_END,
    "",
  ].join("\n");

  writeFileSync(claudePath, content, "utf-8");
  return { hadExisting: true, userRulesPreserved: true };
}

/**
 * Extracts the user rules section from a managed CLAUDE.md.
 */
export function extractUserRules(projectRoot: string): string | null {
  const claudePath = join(projectRoot, "CLAUDE.md");
  if (!existsSync(claudePath)) return null;

  const content = readFileSync(claudePath, "utf-8");
  if (!content.includes(USER_START) || !content.includes(USER_END)) {
    return null;
  }

  const start = content.indexOf(USER_START) + USER_START.length;
  const end = content.indexOf(USER_END);
  return content.substring(start, end).trim();
}
