export interface EstimationValues {
  fields: Record<string, number>
  computedResults: Record<string, number>
  validated: boolean
  withinRange: Record<string, boolean>
}
