export interface APIError {
  message: string
  code?: string
  statusCode?: number
}

export interface GenerationMetadata {
  model: string
  timestamp: string
  parameters?: Record<string, unknown>
}

export interface ImageGenerationResult {
  imageUrl: string
  metadata: GenerationMetadata
}

export interface ModelGenerationResult {
  modelUrl: string
  metadata: GenerationMetadata
}
