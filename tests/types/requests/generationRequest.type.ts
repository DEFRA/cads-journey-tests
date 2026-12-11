export interface GenerationRequest {
  data: {
    BatchId: number
    Scenario?: string
    RowCount?: number
    BusinessKeys?: number[]
    References?: number[]
  }
}
