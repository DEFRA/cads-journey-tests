import {
  FileImportBatchResponse,
  GraphQLEndpoint,
  GraphQLRequest,
  GraphQLResponse,
  QueryOptions
} from './graphql.types'
import { CadsDataService } from '../back-end/api/cads.data.service.client'
import { StatusCodes } from 'http-status-codes'

export enum fileImportBatchStatuses {
  Pending = 1,
  Transferred = 2,
  Split = 3,
  Completed = 4,
  Failed = 5
}

export class GraphQLClient extends CadsDataService {
  getEndpoint(endpoint: GraphQLEndpoint): string {
    const endpoints: Record<GraphQLEndpoint, string> = {
      cads: '/graphql/cads',
      cts: '/graphql/cts',
      'cts-audit': '/graphql/cts-audit',
      'cts-transactions': '/graphql/cts-transactions',
      'file-import-batch': '/graphql/file-import-batch'
    }

    return `${endpoints[endpoint]}`
  }

  buildQuery(options: QueryOptions): string {
    const where = options.filters
      .map((f) => `${f.column}: { eq: $${f.variable} }`)
      .join('\n')

    return `
      query(
        ${options.filters.map((f) => `$${f.variable}: String!`).join(', ')}
      ) {
        ${options.table}(where: {
          ${where}
        }) {
          nodes {
            ${options.returnColumns.join(' \n ')}
          }
        }
      }
    `
  }

  async execute<
    TData,
    TVariables extends Record<string, unknown> = Record<string, unknown>
  >(
    endpoint: GraphQLEndpoint,
    query: string,
    variables?: TVariables,
    expectedStatusCode: number = StatusCodes.OK
  ): Promise<GraphQLResponse<TData>> {
    const body: GraphQLRequest<TVariables> = {
      query,
      variables
    }

    const response = await this.post<GraphQLResponse<TData>>(
      this.getEndpoint(endpoint),
      expectedStatusCode,
      {
        data: body,
        headers: {
          'Content-Type': 'application/json'
        }
      }
    )

    return response
  }

  async getfileImportBatchStatus(
    query: string,
    variables?: Record<string, unknown>
  ): Promise<fileImportBatchStatuses> {
    const startTime = Date.now()
    const timeoutMs = 120_000
    const intervalMs = 2_000
    let tries = 0
    let nodesLength = 0
    let groupKey: string
    let response: GraphQLResponse<FileImportBatchResponse>
    while (Date.now() - startTime < timeoutMs && nodesLength === 0) {
      response = await this.execute<FileImportBatchResponse>(
        'cads',
        query,
        variables
      )
      nodesLength = response!.data?.ctsFileImports.nodes.length || 0
    }
    if (response!.data?.ctsFileImports.nodes!.length === 0) {
      throw new Error('Could not find group key')
    }
    while (Date.now() - startTime < timeoutMs) {
      if (response!.data?.ctsFileImports.nodes[0].importStatusId !== 4) {
        response = await this.execute<FileImportBatchResponse>(
          'cads',
          query,
          variables
        )
      }

      const fileImport = response!.data?.ctsFileImports.nodes[0]
      const status = fileImport!.importStatusId
      groupKey = fileImport!.groupKey

      console.log(`Batch: ${groupKey} Status: ${status} (Tries: ${tries++})`)

      switch (status) {
        case 4:
          return fileImportBatchStatuses.Completed
        case 5:
          throw new Error(`File import batch ${groupKey} failed`)
        case 1:
        case 2:
        case 3:
          break

        default:
          throw new Error(`Unexpected batch status: ${status}`)
      }

      const remainingMs = timeoutMs - (Date.now() - startTime)

      if (remainingMs <= 0) break

      await new Promise((resolve) =>
        setTimeout(resolve, Math.min(intervalMs, remainingMs))
      )
    }

    throw new Error(
      `File import batch ${groupKey!} timed out after ${timeoutMs}ms`
    )
  }

  async getPromotedRows<TResponseData>(
    endpoint: GraphQLEndpoint,
    query: string,
    variables?: Record<string, unknown>
  ): Promise<GraphQLResponse<TResponseData>> {
    const response = await this.execute<TResponseData>(
      endpoint,
      query,
      variables
    )
    return response
  }
}
