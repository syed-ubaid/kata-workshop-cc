# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.2.0] - 2025-12-04

### Added

- 3D asset generator agent for text-to-3D workflow
- `generate-image` skill using Replicate's nano-banana-pro model
- `generate-3d-model` skill using Fal.ai's SAM 3D API
- Automatic GLB model download and local file management
- Prompt optimization system for game asset generation
- Visual style guide documentation
- Workshop planning documentation and materials
- Sound files: engine (idle/medium/high), collision, brick, honk, combo, basketball
- 3D models: Clawd mascot, basketball
- Generated asset directories with git-ignore configuration

## [0.1.0] - 2025-12-02

### Added

- Initial project scaffolding with Vite + React 19 + TypeScript (SWC)
- React Three Fiber and Drei for 3D rendering
- Basic 3D scene with rotating cube and OrbitControls
- Zustand store setup for game state management
- ESLint 9 flat config with Prettier integration
- Docker and docker-compose setup for containerized development
- npm scripts: dev, build, preview, lint, format, test
