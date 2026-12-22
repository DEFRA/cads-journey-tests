import { test } from '../../fixtures/test.fixture'

test.describe('Cattle Imports Journey Tests @UI', () => {
  test.describe.configure({ timeout: 600_000 })
  test('Imports - Download report', async ({
    cattleImportsPageStepDefinitions
  }) => {
    await cattleImportsPageStepDefinitions.INaviagteToCattleImportsPage()
    await cattleImportsPageStepDefinitions.IDownloadTheReport()
    await cattleImportsPageStepDefinitions.TheReportDownloadedSuccessfully()
  })
})
