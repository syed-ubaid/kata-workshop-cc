# Visual Style Guide

A comprehensive guide to recreating the Mini Motorways-inspired visual aesthetic used in this car game.

## Design Philosophy

The visual style draws inspiration from **Mini Motorways** by Dinosaur Polo Club - characterized by:
- Soft, muted color palettes
- Light neutral backgrounds that blend with the ground
- Colored shadows (not black)
- Gentle depth via fog
- Objects defined by soft lighting rather than outlines
- Elegant, minimal aesthetic

---

## Color Palette

### Environment Colors
| Element | Hex | Description |
|---------|-----|-------------|
| Background | `#E8E4DC` | Warm cream - matches ground for seamless horizon |
| Fog | `#D4CFC7` | Slightly darker cream - creates depth |
| Ground | `#E8E4DC` | Same as background |
| Walls | `#D4CFC7` | Subtle distinction from ground |
| Shadow Tint | `#8B7B8B` | Dusty purple-gray for colored shadows |

### Object Colors
| Element | Hex | Description |
|---------|-----|-------------|
| Car Body | `#E07A5F` | Dusty coral/terracotta |
| Car Accent | `#5C5C5C` | Soft dark gray (not black) |
| Brick | `#C97C5D` | Muted terracotta |

### Obstacle Colors (muted, harmonious)
| Name | Hex | Description |
|------|-----|-------------|
| Dusty Blue | `#5B8FB9` | Calm, muted blue |
| Dusty Coral | `#E07A5F` | Warm, earthy |
| Soft Caramel | `#D4A574` | Gentle orange/brown |
| Dusty Purple | `#8B7B8B` | Subtle accent |

---

## Lighting Setup

### Key Principles
1. **High ambient light** - Reduces harsh contrast
2. **Low directional light** - Gentle shadows
3. **Warm light colors** - Adds softness
4. **Colored shadows** - Via ContactShadows

### Implementation (React Three Fiber)

```tsx
// Ambient - high intensity, warm tint
<ambientLight intensity={1.2} color="#FFF8F0" />

// Directional - low intensity for gentle shadows
<directionalLight
  position={[50, 100, 50]}
  intensity={0.4}
  color="#FFF5E6"
  castShadow
  shadow-mapSize={[2048, 2048]}
  shadow-bias={-0.0001}
/>

// Hemisphere - cream to cream variation
<hemisphereLight args={['#E8E4DC', '#D4CFC7', 0.5]} />

// Contact shadows - the key to colored shadows
<ContactShadows
  position={[0, 0.01, 0]}
  opacity={0.35}
  scale={200}
  blur={2.5}
  far={50}
  color="#8B7B8B"  // Dusty purple tint
/>
```

---

## Materials

### Standard Material Settings
All objects use `meshStandardMaterial` with specific roughness values:

| Element | Roughness | Notes |
|---------|-----------|-------|
| Ground | 0.9 | Very matte |
| Walls | 0.8 | Slightly matte |
| Car Body | 0.7 | Slight sheen |
| Car Accent/Wheels | 0.8 | Matte |
| Obstacles | 0.7 | Slight sheen |
| Bricks | 0.75 | Semi-matte |

### Example Material
```tsx
<meshStandardMaterial
  color="#E07A5F"
  roughness={0.7}
/>
```

### What NOT to Use
- `meshToonMaterial` - Too flat/cartoon
- `meshBasicMaterial` - No lighting interaction
- `Outlines` component - Breaks soft aesthetic

---

## Atmosphere & Depth

### Fog Configuration
```tsx
// Exponential fog for natural falloff
<fogExp2
  attach="fog"
  args={['#D4CFC7', 0.015]}
/>
```

- **Color**: Slightly darker than background for depth
- **Density**: 0.015 - visible but not overwhelming
- **Type**: Exponential (`fogExp2`) for natural falloff

### Background
```tsx
<color attach="background" args={['#E8E4DC']} />
```

Background matches ground color exactly for seamless blending.

---

## Post-Processing

### Color Grading
Subtle adjustments to enhance the soft, muted feel:

```tsx
import {
  EffectComposer,
  BrightnessContrast,
  HueSaturation
} from '@react-three/postprocessing'

<EffectComposer>
  <BrightnessContrast brightness={0.02} contrast={-0.05} />
  <HueSaturation saturation={-0.1} />
</EffectComposer>
```

| Effect | Value | Purpose |
|--------|-------|---------|
| Brightness | +0.02 | Slight lift |
| Contrast | -0.05 | Softer contrast |
| Saturation | -0.1 | Muted colors |

### What to Avoid
- **Bloom** - Creates glow that breaks minimal aesthetic
- **SSAO/N8AO** - Too realistic for this style
- **Vignette** - Draws too much attention

---

## Shadow System

### Colored Shadows
The key to Mini Motorways aesthetic is **tinted shadows**:

1. **ContactShadows** from `@react-three/drei`
2. Custom color (dusty purple `#8B7B8B`)
3. High blur (2.5) for softness
4. Moderate opacity (0.35)

### Shadow Properties
```tsx
<ContactShadows
  position={[0, 0.01, 0]}  // Just above ground
  opacity={0.35}            // Not too dark
  scale={200}               // Cover arena
  blur={2.5}                // Soft edges
  far={50}                  // Reasonable distance
  color="#8B7B8B"           // Tinted!
/>
```

---

## Visual Comparison

| Aspect | Typical 3D Game | Mini Motorways Style |
|--------|-----------------|----------------------|
| Background | Colored sky | Neutral cream |
| Ground | Distinct texture | Blends with sky |
| Shadows | Black, sharp | Tinted, soft |
| Materials | Toon or PBR | Standard, matte |
| Outlines | Present | Absent |
| Colors | Saturated | Muted |
| Contrast | High | Low |
| Feel | Energetic | Calm, elegant |

---

## Implementation Checklist

- [ ] Set background to warm cream `#E8E4DC`
- [ ] Set fog to slightly darker cream `#D4CFC7`
- [ ] Ground matches background color
- [ ] Ambient light intensity 1.0+ with warm tint
- [ ] Directional light intensity 0.4-0.5
- [ ] Add ContactShadows with tinted color
- [ ] All materials use `meshStandardMaterial`
- [ ] Roughness values 0.7-0.9 (matte)
- [ ] Remove any outlines
- [ ] Post-processing: slight desaturation, lower contrast
- [ ] No bloom effect

---

## Required Dependencies

```json
{
  "@react-three/fiber": "^9.x",
  "@react-three/drei": "^10.x",
  "@react-three/postprocessing": "^3.x",
  "three": "^0.180+"
}
```

Key imports:
```tsx
import { ContactShadows } from '@react-three/drei'
import {
  EffectComposer,
  BrightnessContrast,
  HueSaturation
} from '@react-three/postprocessing'
```

---

## File Reference

| File | Visual Role |
|------|-------------|
| `src/constants/colors.ts` | Central color palette |
| `src/App.tsx` | Background, fog |
| `src/components/Scene.tsx` | Lighting, ContactShadows |
| `src/components/Effects.tsx` | Post-processing |
| `src/components/Ground.tsx` | Ground material |
| `src/components/Car.tsx` | Car materials |
| `src/components/Obstacle.tsx` | Obstacle materials |
| `src/components/BrickWall.tsx` | Brick materials |
