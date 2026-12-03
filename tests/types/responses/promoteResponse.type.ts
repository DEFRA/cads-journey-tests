import { RunStatuses } from '../../utils/enums'

export type PromoteResponse = {
  correlationId: string
  status: RunStatuses
  message: string
}
