---
name: changelog-updater
description: Proactively suggests updating CHANGELOG.md after meaningful code changes. Triggers after commits involving new features, bug fixes, breaking changes, or significant refactoring. Use common sense to determine when a changelog update is warranted.
---

# Changelog Updater

This skill helps maintain the project's CHANGELOG.md by proactively suggesting updates after meaningful commits.

## When to Proactively Suggest an Update

After completing work that involves:

- **New features** - Any user-facing functionality added
- **Bug fixes** - Issues that were resolved
- **Breaking changes** - API modifications, removed features, changed behavior
- **Significant refactoring** - Changes that affect how the code is used
- **Dependency updates** - When they affect users (security fixes, new capabilities)
- **Multiple related commits** - When several commits together form a logical, changelog-worthy change

## When NOT to Suggest

Do not prompt for changelog updates after:

- Typo fixes, formatting changes, or comment updates
- Internal refactoring with no external impact
- WIP or draft commits
- Test-only changes (unless adding significant test coverage)
- Build/CI configuration changes
- Documentation updates (unless major)

## How to Update the Changelog

### Step 1: Read Current State

1. Read `CHANGELOG.md` to understand the existing format
2. Check git log for commits since the last version entry
3. Identify which changes are changelog-worthy

### Step 2: Ask User for Confirmation

Before making any changes, ask the user:
- "Would you like me to update the changelog with these changes?"
- Present a summary of what would be added

### Step 3: Categorize Changes

Use these categories from Keep a Changelog:

- **Added** - New features
- **Changed** - Changes in existing functionality
- **Deprecated** - Soon-to-be removed features
- **Removed** - Now removed features
- **Fixed** - Bug fixes
- **Security** - Vulnerability fixes

### Step 4: Suggest Version Bump

Based on Semantic Versioning:
- **Major** (X.0.0) - Breaking changes
- **Minor** (0.X.0) - New features, backwards compatible
- **Patch** (0.0.X) - Bug fixes, backwards compatible

### Step 5: Format the Entry

Match the existing CHANGELOG.md format exactly:
- Use date format: YYYY-MM-DD
- Use markdown headers: `## [version] - date`
- Use category headers: `### Category`
- Use bullet points for individual changes

## Example Entry Format

```markdown
## [0.2.0] - 2025-12-02

### Added

- New car physics system with realistic acceleration
- Collision detection for obstacles

### Fixed

- Camera jitter when moving at high speeds
```

## Important Notes

- Always read the existing CHANGELOG.md first to match its style
- Keep descriptions concise but informative
- Focus on what changed from the user's perspective
- Group related changes together under one bullet point when appropriate
