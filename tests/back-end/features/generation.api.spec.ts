import { StatusCodes } from 'http-status-codes'
import { test } from '../../fixtures/test.fixture'
import { ScenarioTypes } from '../../utils/enums'
import { TableNames } from '../../utils/database'

test.describe('Generation API Journey Tests @API', () => {
  test('INSERT - Generation endpoint returns 200 OK status code', async ({
    generationApiStepDefinitions
  }) => {
    const scenario =
      await generationApiStepDefinitions.getRequestToGenerationScenariosEndpoint(
        TableNames.CTS.Locations,
        ScenarioTypes.BulkInsert
      )!
    await generationApiStepDefinitions.getRequestToGenerationEndpoint({
      data: {
        BatchId: await generationApiStepDefinitions.getBatchId(),
        Scenario: scenario?.name,
        RowCount: 10
      }
    })
    await generationApiStepDefinitions.verifyResponse()
    await generationApiStepDefinitions.generateCSVFile()
  })
  test.skip('INSERT - Generation endpoint returns 200 OK status code - with update business keys', async ({
    generationApiStepDefinitions
  }) => {
    const scenario =
      await generationApiStepDefinitions.getRequestToGenerationScenariosEndpoint(
        TableNames.CTS.Locations,
        ScenarioTypes.BulkInsert
      )!
    await generationApiStepDefinitions.getRequestToGenerationEndpoint({
      data: {
        BatchId: await generationApiStepDefinitions.getBatchId(),
        Scenario: scenario?.name,
        RowCount: 10,
        UpdateBusinessKeys: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
      }
    })
    await generationApiStepDefinitions.verifyResponse()
    await generationApiStepDefinitions.generateCSVFile()
  })
  test('UPDATE - Generation endpoint returns 200 OK status code', async ({
    generationApiStepDefinitions
  }) => {
    const scenario =
      await generationApiStepDefinitions.getRequestToGenerationScenariosEndpoint(
        TableNames.CTS.Locations,
        ScenarioTypes.Delta
      )!
    await generationApiStepDefinitions.getRequestToGenerationEndpoint({
      data: {
        BatchId: await generationApiStepDefinitions.getBatchId(),
        Scenario: scenario?.name,
        UpdateBusinessKeys: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
      }
    })
    await generationApiStepDefinitions.verifyResponse()
    await generationApiStepDefinitions.generateCSVFile()
  })
  test.skip('Invalid request - Generation endpoint returns 400 BAD REQUEST status code - Invalid scenario', async ({
    generationApiStepDefinitions
  }) => {
    await generationApiStepDefinitions.getRequestToGenerationEndpoint(
      {
        data: {
          BatchId: await generationApiStepDefinitions.getBatchId(),
          Scenario: 'bulk_insert',
          RowCount: 1
        }
      },
      StatusCodes.BAD_REQUEST
    )
  })
  test('Invalid request - Generation endpoint returns 400 BAD REQUEST status code - Bulk Insert without row count', async ({
    generationApiStepDefinitions
  }) => {
    const scenario =
      await generationApiStepDefinitions.getRequestToGenerationScenariosEndpoint(
        TableNames.CTS.Locations,
        ScenarioTypes.BulkInsert
      )!
    await generationApiStepDefinitions.getRequestToGenerationEndpoint(
      {
        data: {
          BatchId: await generationApiStepDefinitions.getBatchId(),
          Scenario: scenario?.name
        }
      },
      StatusCodes.BAD_REQUEST
    )
  })
})
