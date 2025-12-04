import * as fs from 'fs'
import * as path from 'path'

function loadEnv(): Record<string, string> {
  const envPath = path.join(process.cwd(), '.env')
  const env: Record<string, string> = {}

  if (!fs.existsSync(envPath)) {
    return env
  }

  const contents = fs.readFileSync(envPath, 'utf-8')
  const lines = contents.split('\n')

  for (const line of lines) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue

    const [key, ...valueParts] = trimmed.split('=')
    if (!key) continue

    let value = valueParts.join('=').trim()
    // Remove quotes if present
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1)
    }

    env[key.trim()] = value
  }

  return env
}

const envVars = loadEnv()

export function getEnvVar(key: string): string {
  const value = envVars[key] || process.env[key]
  if (!value) {
    throw new Error(
      `Environment variable ${key} is not set. Please add it to your .env file.`,
    )
  }
  return value
}

export function hasEnvVar(key: string): boolean {
  return !!(envVars[key] || process.env[key])
}
