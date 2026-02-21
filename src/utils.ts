import { writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname } from "node:path";

// ANSI color helpers — zero dependencies
export const bold = (s: string) => `\x1b[1m${s}\x1b[0m`;
export const green = (s: string) => `\x1b[32m${s}\x1b[0m`;
export const cyan = (s: string) => `\x1b[36m${s}\x1b[0m`;
export const yellow = (s: string) => `\x1b[33m${s}\x1b[0m`;
export const dim = (s: string) => `\x1b[2m${s}\x1b[0m`;
export const red = (s: string) => `\x1b[31m${s}\x1b[0m`;

export function ensureDir(dirPath: string): void {
  if (!existsSync(dirPath)) {
    mkdirSync(dirPath, { recursive: true });
  }
}

export function writeIfMissing(filePath: string, content: string): boolean {
  ensureDir(dirname(filePath));
  if (existsSync(filePath)) {
    return false;
  }
  writeFileSync(filePath, content, "utf-8");
  return true;
}

export function writeAlways(filePath: string, content: string): void {
  ensureDir(dirname(filePath));
  writeFileSync(filePath, content, "utf-8");
}
