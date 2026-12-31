export interface GenerationRequest {
  data: {
    BatchId: number
    Scenario?: string
    RowCount?: number
    UpdateBusinessKeys?: number[]
    DeleteBusinessKeys?: number[]
  }
}
