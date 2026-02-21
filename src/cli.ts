#!/usr/bin/env node

import { Command } from "commander";
import { resolve } from "node:path";
import { runInit } from "./commands/init.js";
import { runReset } from "./commands/reset.js";
import { bold, dim } from "./utils.js";

const program = new Command();

program
  .name("claude-project-manager")
  .description("Turn Claude Code into an autonomous project manager")
  .version("1.0.0");

program
  .command("init")
  .description("Initialize project management in the current directory")
  .option("-d, --dir <path>", "Target directory (default: current directory)")
  .action((opts: { dir?: string }) => {
    const targetDir = resolve(opts.dir ?? process.cwd());
    runInit(targetDir);
  });

program
  .command("reset")
  .description("Re-scaffold missing files and update agent rules to latest version")
  .option("-d, --dir <path>", "Target directory (default: current directory)")
  .action((opts: { dir?: string }) => {
    const targetDir = resolve(opts.dir ?? process.cwd());
    runReset(targetDir);
  });

// Default: show help with branding
program.addHelpText("beforeAll", () => {
  return [
    "",
    bold("  claude-project-manager") + dim(" — autonomous project management for Claude Code"),
    "",
  ].join("\n");
});

program.parse();
