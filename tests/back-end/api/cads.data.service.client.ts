import { StatusCodes } from 'http-status-codes'
import { BaseClient } from './base.client'
import { RunStatuses, PromoteTypes, EndPoints } from '../../utils/enums'
import { PromoteResponse } from '../../types/responses/promoteResponse.type'
import { PromoteRunResponse } from '../../types/responses/promoteRunResponse.type'

export class CadsDataService extends BaseClient {
  async get<T>(
    url: string,
    statusCode: StatusCodes,
    options?: object,
    params?: { [key: string]: string | number | boolean },
    cognitoAccessToken: boolean = false
  ): Promise<T> {
    return await super.get<T>(
      url,
      statusCode,
      options,
      params,
      cognitoAccessToken
    )
  }

  async post<T>(
    url: string,
    statusCode: StatusCodes,
    options?: object,
    params?: { [key: string]: string | number | boolean },
    cognitoAccessToken: boolean = false
  ): Promise<T> {
    return await super.post<T>(
      url,
      statusCode,
      options,
      params,
      cognitoAccessToken
    )
  }

  async promoteData(type: PromoteTypes) {
    let response: PromoteResponse
    try {
      response = await this.post<PromoteResponse>(
        EndPoints.Promote + type,
        StatusCodes.ACCEPTED,
        {
          data: {
            deleteSource: false
          }
        }
      )
    } catch (error) {
      if (error instanceof Error && error.message.includes('409')) {
        response = await this.post<PromoteResponse>(
          EndPoints.Promote + type,
          StatusCodes.ACCEPTED,
          {
            data: {
              deleteSource: false
            }
          }
        )
      }
      throw new Error(`Promote failed: ${error}`)
    }
    const startTime = Date.now()
    const timeoutMs = 300_000
    const intervalMs = 2_000
    let promoteRunResponse: PromoteRunResponse
    let runlistlength = 0

    while (Date.now() - startTime < timeoutMs && runlistlength === 0) {
      promoteRunResponse = await this.post<PromoteRunResponse>(
        EndPoints.DBAdminCtsImport,
        StatusCodes.OK,
        {
          data: {
            command: 'runs',
            args: { run_id: 1, correlation_id: response.correlationId }
          }
        }
      )
      runlistlength = promoteRunResponse.result.length
    }

    while (Date.now() - startTime < timeoutMs) {
      promoteRunResponse = await this.post<PromoteRunResponse>(
        EndPoints.DBAdminCtsImport,
        StatusCodes.OK,
        {
          data: {
            command: 'runs',
            args: { run_id: 1, correlation_id: response.correlationId }
          }
        }
      )
      switch (promoteRunResponse!.result[0].status) {
        case RunStatuses.Complete:
          return promoteRunResponse!.result[0].status
        case RunStatuses.Failed:
        case RunStatuses.CompleteWithErrors:
          throw new Error(
            `Promote failed: ${promoteRunResponse!.result[0].status}`
          )
        default:
          break
      }

      const remainingMs = timeoutMs - (Date.now() - startTime)

      if (remainingMs <= 0) break

      await new Promise((resolve) =>
        setTimeout(resolve, Math.min(intervalMs, remainingMs))
      )
    }

    throw new Error(`Promote ${type} timed out after ${timeoutMs}ms`)
  }
}
