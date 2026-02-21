import { existsSync } from "node:fs";
import { join, basename } from "node:path";
import { scaffoldDotClaude } from "../scaffold.js";
import { mergeCLAUDEmd } from "../claude-md.js";
import { bold, green, cyan, yellow, dim } from "../utils.js";

export function runInit(targetDir: string): void {
  const projectName = basename(targetDir);

  console.log("");
  console.log(bold("  claude-project-manager init"));
  console.log(dim(`  Project: ${projectName}`));
  console.log(dim(`  Path:    ${targetDir}`));
  console.log("");

  // Step 1: Scaffold .claude/ directory
  const dotClaudeExists = existsSync(join(targetDir, ".claude"));
  console.log(
    dotClaudeExists
      ? yellow("  .claude/ directory exists — preserving existing files")
      : green("  Creating .claude/ directory structure...")
  );

  const { created, skipped } = scaffoldDotClaude(targetDir);

  for (const file of created) {
    console.log(green(`    + ${file}`));
  }
  for (const file of skipped) {
    console.log(dim(`    ~ ${file} (already exists, skipped)`));
  }

  console.log("");

  // Step 2: Merge CLAUDE.md
  const claudeExists = existsSync(join(targetDir, "CLAUDE.md"));
  if (claudeExists) {
    console.log(
      yellow("  CLAUDE.md exists — preserving your rules, injecting PM agent rules")
    );
  } else {
    console.log(green("  Creating CLAUDE.md with PM agent rules..."));
  }

  const mergeResult = mergeCLAUDEmd(targetDir);

  if (mergeResult.hadExisting && mergeResult.userRulesPreserved) {
    console.log(green("    Your existing rules are preserved in the USER-RULES section"));
  }
  console.log(green("    PM agent rules injected into AGENT-RULES section"));

  // Done
  console.log("");
  console.log(bold(green("  Done! Claude is now your project manager.")));
  console.log("");
  console.log("  What happened:");
  console.log(
    cyan("    .claude/codebase/") + "  — Architecture docs, file tree, component maps"
  );
  console.log(
    cyan("    .claude/docs/") + "      — Cached external documentation"
  );
  console.log(
    cyan("    .claude/tasks/") + "     — Task board, backlog, changelog"
  );
  console.log(
    cyan("    .claude/memory/") + "    — Decisions, context, session history"
  );
  console.log(cyan("    CLAUDE.md") + "          — Agent rules (your rules preserved)");
  console.log("");
  console.log("  Next steps:");
  console.log(dim("    1. Open Claude Code in this project"));
  console.log(dim('    2. Tell it what to build: "Build me a REST API with auth"'));
  console.log(dim("    3. Watch it plan, build, and track everything autonomously"));
  console.log("");
}
