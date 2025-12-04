import Replicate from 'replicate'
import * as fs from 'fs'
import * as path from 'path'
import { getEnvVar } from '../utils/env'
import { IMAGES_DIR, ensureDirectories } from '../utils/path-resolver'
import type { ImageGenerationResult } from './types'

interface GenerateImageOptions {
  prompt: string
  aspectRatio?: string
  baseImage?: string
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

export async function generateImage(
  options: GenerateImageOptions,
): Promise<ImageGenerationResult> {
  const apiToken = getEnvVar('REPLICATE_API_TOKEN')
  const replicate = new Replicate({ auth: apiToken })

  const input: Record<string, unknown> = {
    prompt: options.prompt,
    aspect_ratio: options.aspectRatio || '1:1',
    resolution: '1K',
    output_format: 'png',
    safety_tolerance: 5,
  }

  if (options.baseImage) {
    input.image = options.baseImage
  }

  try {
    const output = await replicate.run('google/nano-banana-pro', { input })

    // The output is a FileOutput object that yields Uint8Array chunks
    // Collect all chunks into a single buffer
    const chunks: Uint8Array[] = []
    for await (const chunk of output as AsyncIterable<Uint8Array>) {
      chunks.push(chunk)
    }

    if (chunks.length === 0) {
      throw new Error('No output received from Replicate API')
    }

    // Concatenate all chunks into a single buffer
    const totalLength = chunks.reduce((sum, chunk) => sum + chunk.length, 0)
    const imageBuffer = new Uint8Array(totalLength)
    let offset = 0
    for (const chunk of chunks) {
      imageBuffer.set(chunk, offset)
      offset += chunk.length
    }

    // Save the image buffer to a file
    ensureDirectories()

    const sanitized = sanitizeFilename(options.prompt.split(',')[0] || 'image')
    const timestamp = getTimestamp()
    const filename = `image_${sanitized}_${timestamp}.png`
    const filepath = path.join(IMAGES_DIR, filename)

    fs.writeFileSync(filepath, imageBuffer)

    // Return the filepath as the "imageUrl" for compatibility
    return {
      imageUrl: filepath,
      metadata: {
        model: 'google/nano-banana-pro',
        timestamp: new Date().toISOString(),
      },
    }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error)
    throw new Error(`Replicate API error: ${errorMessage}`)
  }
}
