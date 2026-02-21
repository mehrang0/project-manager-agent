import { join, basename } from "node:path";
import { scaffoldDotClaude } from "../scaffold.js";
import { mergeCLAUDEmd, extractUserRules } from "../claude-md.js";
import { bold, green, yellow, dim } from "../utils.js";

export function runReset(targetDir: string): void {
  const projectName = basename(targetDir);

  console.log("");
  console.log(bold("  claude-project-manager reset"));
  console.log(dim(`  Project: ${projectName}`));
  console.log("");

  // Preserve user rules
  const userRules = extractUserRules(targetDir);
  if (userRules) {
    console.log(green("  User rules found and preserved"));
  }

  // Re-scaffold (writeIfMissing means existing files won't be overwritten)
  console.log(yellow("  Re-scaffolding .claude/ structure..."));
  const { created, skipped } = scaffoldDotClaude(targetDir);

  for (const file of created) {
    console.log(green(`    + ${file}`));
  }
  for (const file of skipped) {
    console.log(dim(`    ~ ${file} (preserved)`));
  }

  console.log("");

  // Re-inject latest rules
  console.log(yellow("  Updating PM agent rules in CLAUDE.md..."));
  mergeCLAUDEmd(targetDir);
  console.log(green("    Agent rules updated to latest version"));

  if (userRules) {
    console.log(green("    Your custom rules are untouched"));
  }

  console.log("");
  console.log(bold(green("  Reset complete.")));
  console.log(
    dim("  Existing task data, memory, and docs were preserved.")
  );
  console.log(
    dim("  Only missing scaffold files were recreated and agent rules updated.")
  );
  console.log("");
}
