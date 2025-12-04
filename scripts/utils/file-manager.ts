import * as fs from 'fs'
import * as path from 'path'
import * as https from 'https'
import * as http from 'http'

interface SaveOptions {
  url: string
  description: string
  directory: string
}

interface DownloadOptions {
  maxRetries?: number
  retryDelay?: number
  timeout?: number
}

function sanitizeFilename(description: string): string {
  return description
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
}

function getTimestamp(): string {
  const now = new Date()
  return now
    .toISOString()
    .replace(/[:-]/g, '')
    .replace(/\..+/, '')
    .replace('T', '_')
}

async function downloadFileWithRetry(
  url: string,
  destPath: string,
  options: DownloadOptions = {},
): Promise<void> {
  const { maxRetries = 3, retryDelay = 1000, timeout = 90000 } = options

  let lastError: Error | null = null

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      await downloadFile(url, destPath, timeout)
      return // Success
    } catch (error) {
      lastError = error as Error
      console.error(
        `Download attempt ${attempt}/${maxRetries} failed: ${lastError.message}`,
      )

      if (attempt < maxRetries) {
        const delay = retryDelay * Math.pow(2, attempt - 1) // Exponential backoff
        console.error(`Retrying in ${delay}ms...`)
        await new Promise((resolve) => setTimeout(resolve, delay))
      }
    }
  }

  throw new Error(
    `Failed to download after ${maxRetries} attempts: ${lastError?.message}`,
  )
}

async function downloadFile(
  url: string,
  destPath: string,
  timeout: number,
): Promise<void> {
  return new Promise((resolve, reject) => {
    const protocol = url.startsWith('https') ? https : http
    const file = fs.createWriteStream(destPath)

    const timeoutId = setTimeout(() => {
      file.close()
      fs.unlink(destPath, () => {})
      reject(new Error(`Download timeout after ${timeout}ms`))
    }, timeout)

    protocol
      .get(url, (response) => {
        // Handle redirects
        if (response.statusCode === 301 || response.statusCode === 302) {
          const redirectUrl = response.headers.location
          if (!redirectUrl) {
            reject(new Error('Redirect with no location header'))
            return
          }
          clearTimeout(timeoutId)
          file.close()
          downloadFile(redirectUrl, destPath, timeout)
            .then(resolve)
            .catch(reject)
          return
        }

        if (response.statusCode !== 200) {
          clearTimeout(timeoutId)
          file.close()
          fs.unlink(destPath, () => {})
          reject(
            new Error(
              `HTTP ${response.statusCode}: ${response.statusMessage}`,
            ),
          )
          return
        }

        response.pipe(file)
        file.on('finish', () => {
          clearTimeout(timeoutId)
          file.close()
          resolve()
        })
      })
      .on('error', (err) => {
        clearTimeout(timeoutId)
        file.close()
        fs.unlink(destPath, () => {})
        reject(err)
      })

    file.on('error', (err) => {
      clearTimeout(timeoutId)
      fs.unlink(destPath, () => {})
      reject(err)
    })
  })
}

export async function saveImage(options: SaveOptions): Promise<string> {
  const { url, description, directory } = options

  // Ensure directory exists
  fs.mkdirSync(directory, { recursive: true })

  const sanitized = sanitizeFilename(description)
  const timestamp = getTimestamp()
  const filename = `image_${sanitized}_${timestamp}.png`
  const filePath = path.join(directory, filename)

  // Use retry logic with 30 second timeout for images
  await downloadFileWithRetry(url, filePath, { timeout: 30000 })

  // Verify file exists and has content
  const stats = fs.statSync(filePath)
  if (stats.size === 0) {
    throw new Error('Downloaded file is empty')
  }

  return filePath
}

export async function saveModel(options: SaveOptions): Promise<string> {
  const { url, description, directory } = options

  // Ensure directory exists
  fs.mkdirSync(directory, { recursive: true })

  const sanitized = sanitizeFilename(description)
  const timestamp = getTimestamp()
  const filename = `model_${sanitized}_${timestamp}.glb`
  const filePath = path.join(directory, filename)

  // Use retry logic with 90 second timeout for large GLB files
  await downloadFileWithRetry(url, filePath, { timeout: 90000 })

  // Verify file exists and has content
  const stats = fs.statSync(filePath)
  if (stats.size === 0) {
    throw new Error('Downloaded file is empty')
  }

  // Basic GLB validation (check magic number)
  const buffer = fs.readFileSync(filePath)
  const magic = buffer.toString('ascii', 0, 4)
  if (magic !== 'glTF') {
    fs.unlinkSync(filePath) // Clean up invalid file
    throw new Error('Downloaded file is not a valid GLB')
  }

  return filePath
}

export function validateImage(imagePath: string): boolean {
  try {
    if (!fs.existsSync(imagePath)) {
      return false
    }
    const stats = fs.statSync(imagePath)
    return stats.size > 0
  } catch {
    return false
  }
}
