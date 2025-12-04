import { fal } from '@fal-ai/client'
import { getEnvVar } from '../utils/env'
import type { ModelGenerationResult } from './types'
import * as fs from 'fs'
import * as path from 'path'

interface GenerateModelOptions {
  imageUrl: string
  prompt: string
}

export async function generateModel(
  options: GenerateModelOptions,
): Promise<ModelGenerationResult> {
  const apiKey = getEnvVar('FAL_KEY')
  fal.config({ credentials: apiKey })

  const input: Record<string, unknown> = {
    image_url: options.imageUrl,
    prompt: options.prompt,
  }

  try {
    const result = await fal.subscribe('fal-ai/sam-3/3d-objects', {
      input,
      logs: true,
      onQueueUpdate: (update) => {
        if (update.status === 'IN_PROGRESS') {
          console.error('Generating 3D model...')
        }
      },
    })

    // SAM 3D returns model_glb in the response
    if (!result.data || !result.data.model_glb) {
      throw new Error('Invalid response from Fal.ai API - no model_glb field')
    }

    if (!result.data.model_glb.url) {
      throw new Error('No GLB URL in response')
    }

    return {
      modelUrl: result.data.model_glb.url,
      metadata: {
        model: 'fal-ai/sam-3/3d-objects',
        timestamp: new Date().toISOString(),
      },
    }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error)

    // Check for segmentation failure
    if (errorMessage.includes('Auto-segmentation produced no masks')) {
      throw new Error(
        `Fal.ai API error: Failed to segment object from image. ` +
          `Try a more specific prompt describing the object (e.g., "red cube", "sports car"). ` +
          `Original error: ${errorMessage}`,
      )
    }

    throw new Error(`Fal.ai API error: ${errorMessage}`)
  }
}

export function uploadImageToFal(imagePath: string): string {
  const imageBuffer = fs.readFileSync(imagePath)
  const base64 = imageBuffer.toString('base64')
  const ext = path.extname(imagePath).slice(1)
  return `data:image/${ext};base64,${base64}`
}
