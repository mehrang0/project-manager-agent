import { join } from "node:path";
import { ensureDir, writeIfMissing } from "./utils.js";
import {
  defaultBoard,
  defaultBacklog,
  defaultChangelog,
  defaultConfig,
  defaultOverview,
  defaultTree,
  defaultStack,
  defaultModels,
  defaultApis,
  defaultPatterns,
  defaultDocsIndex,
  defaultDecisions,
  defaultContext,
} from "./templates/defaults.js";

export interface ScaffoldResult {
  created: string[];
  skipped: string[];
}

export function scaffoldDotClaude(projectRoot: string): ScaffoldResult {
  const base = join(projectRoot, ".claude");
  const created: string[] = [];
  const skipped: string[] = [];

  // Create all directories
  const dirs = [
    join(base, "codebase", "components"),
    join(base, "docs", "cached"),
    join(base, "tasks"),
    join(base, "memory", "sessions"),
  ];

  for (const dir of dirs) {
    ensureDir(dir);
  }

  // Write template files (skip if they already exist to preserve user data)
  const files: [string, string][] = [
    // Codebase
    [join(base, "codebase", "overview.md"), defaultOverview],
    [join(base, "codebase", "tree.md"), defaultTree],
    [join(base, "codebase", "stack.md"), defaultStack],
    [join(base, "codebase", "models.md"), defaultModels],
    [join(base, "codebase", "apis.md"), defaultApis],
    [join(base, "codebase", "patterns.md"), defaultPatterns],

    // Docs
    [join(base, "docs", "index.md"), defaultDocsIndex],

    // Tasks
    [join(base, "tasks", "board.md"), defaultBoard],
    [join(base, "tasks", "backlog.md"), defaultBacklog],
    [join(base, "tasks", "changelog.md"), defaultChangelog],

    // Memory
    [join(base, "memory", "decisions.md"), defaultDecisions],
    [join(base, "memory", "context.md"), defaultContext],

    // Config
    [join(base, "config.md"), defaultConfig],
  ];

  for (const [filePath, content] of files) {
    const wasCreated = writeIfMissing(filePath, content);
    const relative = filePath.replace(projectRoot + "/", "");
    if (wasCreated) {
      created.push(relative);
    } else {
      skipped.push(relative);
    }
  }

  return { created, skipped };
}
