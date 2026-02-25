import type { ArchitectDropZone } from '../types'
import type { CanvasPlacement } from '../types'

export function validatePlacements(
  placements: CanvasPlacement[],
  dropZones: ArchitectDropZone[],
): { score: number; correctZones: string[]; incorrectZones: string[] } {
  const correctZones: string[] = []
  const incorrectZones: string[] = []

  for (const zone of dropZones) {
    const placement = placements.find(p => p.dropZoneId === zone.id)
    if (placement && placement.componentId === zone.acceptsComponentId) {
      correctZones.push(zone.id)
    } else if (placement) {
      incorrectZones.push(zone.id)
    }
  }

  const total = dropZones.length
  const score = total > 0 ? Math.round((correctZones.length / total) * 100) : 0
  return { score, correctZones, incorrectZones }
}
