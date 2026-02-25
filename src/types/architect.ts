export interface CanvasPlacement {
  componentId: string
  dropZoneId: string
}

export interface ArchitectCanvasState {
  placements: CanvasPlacement[]
  validated: boolean
  score: number
}
