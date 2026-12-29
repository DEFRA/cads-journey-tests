import { StatusCodes } from 'http-status-codes'
import { test } from '../../fixtures/test.fixture'
import { ScenarioTypes } from '../../utils/enums'
import { TableNames } from '../../utils/database'
// import { UploadApiStepDefinitions } from '../../back-end/step-definitions/upload.api.step.definitions'
// import { request } from '@playwright/test'
test.describe('Upload API Journey Tests @API', () => {
  test.describe.configure({ timeout: 600_000 })
  test('Upload endpoint Bulk Insert returns 200 OK status code', async ({
    generationApiStepDefinitions,
    uploadApiStepDefinitions
  }) => {
    const scenario =
      await generationApiStepDefinitions.getRequestToGenerationScenariosEndpoint(
        TableNames.CTS.Locations,
        ScenarioTypes.BulkInsert
      )!
    const response =
      await generationApiStepDefinitions.getRequestToGenerationEndpoint({
        data: {
          BatchId: await generationApiStepDefinitions.getBatchId(),
          Scenario: scenario?.name,
          RowCount: 10
        }
      })!
    await uploadApiStepDefinitions.getRequestToUploadEndpoint({
      data: {
        fileName: response.fileName,
        content: response.content
      }
    })
    await uploadApiStepDefinitions.verifyUpload(ScenarioTypes.BulkInsert)
    // TODO: Uncomment this when the promote endpoint is implemented
    /* const uploadApiStepDefinitionIMportRequestContext =
      new UploadApiStepDefinitions(
        await request.newContext({
          baseURL: process.env.apiURL!
        })
      )
    await uploadApiStepDefinitionIMportRequestContext.waitForFileImportBatchToComplete(
      response.groupKey
    )
     const uploadApiStepDefinitionsPromoteRequestContext =
      new UploadApiStepDefinitions(
        await request.newContext({
          baseURL: process.env.CADS_CDS_BACKEND_SECURE_BASE_URL!
        })
      )  
    await uploadApiStepDefinitionsPromoteRequestContext.waitForPromotedRowsToComplete(
      PromoteTypes.Bulk
    ) */
  })
  test('Upload endpoint Bulk Update returns 200 OK status code', async ({
    generationApiStepDefinitions,
    uploadApiStepDefinitions
  }) => {
    const scenario =
      await generationApiStepDefinitions.getRequestToGenerationScenariosEndpoint(
        TableNames.CTS.Locations,
        ScenarioTypes.Delta
      )!
    const response =
      await generationApiStepDefinitions.getRequestToGenerationEndpoint({
        data: {
          BatchId: await generationApiStepDefinitions.getBatchId(),
          Scenario: scenario?.name,
          UpdateBusinessKeys: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
        }
      })!
    await uploadApiStepDefinitions.getRequestToUploadEndpoint({
      data: {
        fileName: response.fileName,
        content: response.content
      }
    })
    await uploadApiStepDefinitions.verifyUpload(ScenarioTypes.Delta)
  })
  test('Invalid request - Upload endpoint returns 400 BAD REQUEST status code - incorrect file name format', async ({
    uploadApiStepDefinitions
  }) => {
    await uploadApiStepDefinitions.getRequestToUploadEndpoint(
      { data: { fileName: 'test.csv', content: 'test content' } },
      StatusCodes.BAD_REQUEST
    )
  })
  test('Upload endpoint Bulk Insert with empty content returns 400 BAD REQUEST status code', async ({
    generationApiStepDefinitions,
    uploadApiStepDefinitions
  }) => {
    const scenario =
      await generationApiStepDefinitions.getRequestToGenerationScenariosEndpoint(
        TableNames.CTS.Locations,
        ScenarioTypes.BulkInsert
      )!
    const response =
      await generationApiStepDefinitions.getRequestToGenerationEndpoint({
        data: {
          BatchId: await generationApiStepDefinitions.getBatchId(),
          Scenario: scenario?.name,
          RowCount: 10
        }
      })!
    await uploadApiStepDefinitions.getRequestToUploadEndpoint(
      {
        data: {
          fileName: response.fileName,
          content: ''
        }
      },
      StatusCodes.BAD_REQUEST
    )
  })
  test('Upload endpoint Bulk Update with empty content returns 400 BAD REQUEST status code', async ({
    generationApiStepDefinitions,
    uploadApiStepDefinitions
  }) => {
    const scenario =
      await generationApiStepDefinitions.getRequestToGenerationScenariosEndpoint(
        TableNames.CTS.Locations,
        ScenarioTypes.Delta
      )!
    const response =
      await generationApiStepDefinitions.getRequestToGenerationEndpoint({
        data: {
          BatchId: await generationApiStepDefinitions.getBatchId(),
          Scenario: scenario?.name,
          UpdateBusinessKeys: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
        }
      })!
    await uploadApiStepDefinitions.getRequestToUploadEndpoint(
      {
        data: {
          fileName: response.fileName,
          content: ''
        }
      },
      StatusCodes.BAD_REQUEST
    )
  })
  test('Upload endpoint duplicate Bulk Insert returns 400 BAD REQUEST status code', async ({
    generationApiStepDefinitions,
    uploadApiStepDefinitions
  }) => {
    const scenario =
      await generationApiStepDefinitions.getRequestToGenerationScenariosEndpoint(
        TableNames.CTS.Locations,
        ScenarioTypes.BulkInsert
      )!
    const response =
      await generationApiStepDefinitions.getRequestToGenerationEndpoint({
        data: {
          BatchId: await generationApiStepDefinitions.getBatchId(),
          Scenario: scenario?.name,
          RowCount: 10
        }
      })!
    await uploadApiStepDefinitions.getRequestToUploadEndpoint({
      data: {
        fileName: response.fileName,
        content: response.content
      }
    })
    await uploadApiStepDefinitions.verifyUpload(ScenarioTypes.BulkInsert)
    await uploadApiStepDefinitions.getRequestToUploadEndpoint(
      {
        data: {
          fileName: response.fileName,
          content: response.content
        }
      },
      StatusCodes.CONFLICT
    )
  })
  test('Upload endpoint duplicate Bulk Update returns 400 BAD REQUEST status code', async ({
    generationApiStepDefinitions,
    uploadApiStepDefinitions
  }) => {
    const scenario =
      await generationApiStepDefinitions.getRequestToGenerationScenariosEndpoint(
        TableNames.CTS.Locations,
        ScenarioTypes.Delta
      )!
    const response =
      await generationApiStepDefinitions.getRequestToGenerationEndpoint({
        data: {
          BatchId: await generationApiStepDefinitions.getBatchId(),
          Scenario: scenario?.name,
          UpdateBusinessKeys: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
        }
      })!
    await uploadApiStepDefinitions.getRequestToUploadEndpoint({
      data: {
        fileName: response.fileName,
        content: response.content
      }
    })
    await uploadApiStepDefinitions.verifyUpload(ScenarioTypes.Delta)
    await uploadApiStepDefinitions.getRequestToUploadEndpoint(
      {
        data: {
          fileName: response.fileName,
          content: response.content
        }
      },
      StatusCodes.CONFLICT
    )
  })
})
