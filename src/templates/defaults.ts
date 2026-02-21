// ─── Tasks ───────────────────────────────────────────────────────────

export const defaultBoard = `# Task Board

## TODO
<!-- Add tasks here as: - [ ] #N — Task description -->

## IN PROGRESS

## DONE
`;

export const defaultBacklog = `# Backlog

Ideas, future features, and low-priority items.

<!-- Add items here as bullet points -->
`;

export const defaultChangelog = `# Changelog

Timestamped log of all changes made to the project.

<!-- Entries are added automatically by the project manager -->
`;

// ─── Codebase ────────────────────────────────────────────────────────

export const defaultOverview = `# Architecture Overview

<!-- This file is auto-maintained by the project manager. -->
<!-- It contains the high-level system design and ASCII diagrams. -->

## System Architecture

> Pending initial codebase analysis.

## Data Flow

> Pending initial codebase analysis.
`;

export const defaultTree = `# Project File Tree

<!-- This file is auto-maintained by the project manager. -->
<!-- Regenerated whenever files are added, removed, or moved. -->

> Pending initial codebase scan.
`;

export const defaultStack = `# Tech Stack

<!-- This file is auto-maintained by the project manager. -->

## Frameworks & Libraries

> Pending initial codebase analysis.

## Dev Dependencies

> Pending initial codebase analysis.

## Infrastructure

> Pending initial codebase analysis.
`;

export const defaultModels = `# Data Models

<!-- This file is auto-maintained by the project manager. -->
<!-- All database schemas, types, and data structures. -->

> Pending initial codebase analysis.
`;

export const defaultApis = `# API Surface

<!-- This file is auto-maintained by the project manager. -->
<!-- All endpoints, routes, and interfaces. -->

> Pending initial codebase analysis.
`;

export const defaultPatterns = `# Patterns & Conventions

<!-- This file is auto-maintained by the project manager. -->
<!-- Coding conventions, naming rules, and established patterns. -->

> Pending initial codebase analysis.
`;

// ─── Docs ────────────────────────────────────────────────────────────

export const defaultDocsIndex = `# Documentation Index

Cached external documentation for this project.

| Name | Source URL | Date Cached | File |
|------|-----------|-------------|------|
<!-- Entries are added automatically when docs are fetched -->
`;

// ─── Memory ──────────────────────────────────────────────────────────

export const defaultDecisions = `# Architecture Decision Records

Significant technical decisions and their rationale.

<!-- Entries are added automatically by the project manager -->
`;

export const defaultContext = `# Persistent Context

Key facts, preferences, and gotchas that should persist across sessions.

## User Preferences

<!-- e.g., preferred frameworks, coding style, etc. -->

## Environment

<!-- e.g., OS, Node version, special setup requirements -->

## Known Gotchas

<!-- Things that broke before and how they were fixed -->
`;

// ─── Config ──────────────────────────────────────────────────────────

export const defaultConfig = `# Project Manager Configuration

## Project
- **Name:** (auto-detected)
- **Type:** (auto-detected)

## Settings
- **Auto-update docs:** true
- **Doc cache max age (days):** 30
- **Session summaries:** true
`;
