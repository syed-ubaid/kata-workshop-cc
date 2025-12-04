import * as fs from 'fs'
import * as path from 'path'
import { execSync } from 'child_process'

function findGitRoot(): string | null {
  try {
    const gitRoot = execSync('git rev-parse --show-toplevel', {
      encoding: 'utf-8',
      stdio: ['pipe', 'pipe', 'ignore'],
    }).trim()
    return gitRoot || null
  } catch {
    return null
  }
}

function findProjectRoot(): string {
  // Try git root first
  const gitRoot = findGitRoot()
  if (gitRoot && fs.existsSync(path.join(gitRoot, 'package.json'))) {
    return gitRoot
  }

  // Fallback to process.cwd() if it has package.json
  const cwd = process.cwd()
  if (fs.existsSync(path.join(cwd, 'package.json'))) {
    return cwd
  }

  // Last resort: walk up from cwd looking for package.json
  let current = cwd
  for (let i = 0; i < 10; i++) {
    if (fs.existsSync(path.join(current, 'package.json'))) {
      return current
    }
    const parent = path.dirname(current)
    if (parent === current) break
    current = parent
  }

  throw new Error('Could not find project root (no package.json found)')
}

export const PROJECT_ROOT = findProjectRoot()
export const PUBLIC_DIR = path.join(PROJECT_ROOT, 'public')
export const IMAGES_DIR = path.join(PUBLIC_DIR, 'images', 'generated')
export const MODELS_DIR = path.join(PUBLIC_DIR, '3d', 'generated')

// Ensure directories exist
export function ensureDirectories(): void {
  fs.mkdirSync(IMAGES_DIR, { recursive: true })
  fs.mkdirSync(MODELS_DIR, { recursive: true })
}
