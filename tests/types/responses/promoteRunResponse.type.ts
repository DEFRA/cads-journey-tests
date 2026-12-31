export type Result = {
  runId: string
  status: string
  created_at: Date
  completed_at: Date
  correlation_id: string
  bulk_completed_at: string
}

export type PromoteRunResponse = {
  command: string
  result: Result[]
}
