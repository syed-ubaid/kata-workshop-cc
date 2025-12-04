interface OptimizationOptions {
  description: string
  assetType?: 'vehicle' | 'obstacle' | 'prop' | 'general'
}

const GAME_ASSET_DIRECTIVES = [
  '1:1 aspect ratio',
  'white background',
  'isometric view',
  'game asset',
  'suitable for 3D conversion',
  '1024px',
  'clean edges',
  'simple design',
  'high quality render',
]

const TYPE_SPECIFIC_HINTS: Record<string, string[]> = {
  vehicle: ['side view', 'wheels visible', 'streamlined design'],
  obstacle: ['geometric', 'stackable', 'destructible appearance'],
  prop: ['detailed', 'recognizable silhouette'],
  general: [],
}

export function optimizePrompt(options: OptimizationOptions): string {
  const { description, assetType = 'general' } = options

  const parts = [
    description,
    ...TYPE_SPECIFIC_HINTS[assetType],
    ...GAME_ASSET_DIRECTIVES,
  ]

  return parts.join(', ')
}

export function extractDescription(prompt: string): string {
  // Extract the original description from an optimized prompt
  const firstComma = prompt.indexOf(',')
  if (firstComma === -1) return prompt
  return prompt.slice(0, firstComma).trim()
}
