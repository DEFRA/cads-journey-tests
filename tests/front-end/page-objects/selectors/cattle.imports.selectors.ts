import type { TestEnv } from '../../../../configs/env'

type CattleImportsSelectors = {
  yearDropdown: string
  monthDropdown: string
  downloadButton: string
  downloadAsExcelButton: string
  reportDownloadSuccessBanner: string
  requestAnotherReportLink: string
  checkStatusButton: string
}

const cattleImportsSelectorsByEnv: Record<TestEnv, CattleImportsSelectors> = {
  docker: {
    yearDropdown: '#year',
    monthDropdown: '#month',
    downloadButton: 'Request report',
    downloadAsExcelButton: 'Download as Excel (xlsx)',
    reportDownloadSuccessBanner: '.govuk-notification-banner--success',
    requestAnotherReportLink: 'Return to the report form',
    checkStatusButton: 'Check status'
  },
  local: {
    yearDropdown: '#year',
    monthDropdown: '#month',
    downloadButton: 'Request report',
    downloadAsExcelButton: 'Download as Excel (xlsx)',
    reportDownloadSuccessBanner: '.govuk-notification-banner--success',
    requestAnotherReportLink: 'Return to the report form',
    checkStatusButton: 'Check status'
  },
  dev: {
    yearDropdown: '#year',
    monthDropdown: '#month',
    downloadButton: 'Request report',
    downloadAsExcelButton: 'Download as Excel (xlsx)',
    reportDownloadSuccessBanner: '.govuk-notification-banner--success',
    requestAnotherReportLink: '.govuk-notification-banner__link',
    checkStatusButton: 'Check status'
  },
  test: {
    yearDropdown: '#year',
    monthDropdown: '#month',
    downloadButton: 'Request report',
    downloadAsExcelButton: 'Download as Excel (xlsx)',
    reportDownloadSuccessBanner: '.govuk-notification-banner--success',
    requestAnotherReportLink: 'Return to the report form',
    checkStatusButton: 'Check status'
  },
  'ext-test': {
    yearDropdown: '#year',
    monthDropdown: '#month',
    downloadButton: 'Request report',
    downloadAsExcelButton: 'Download as Excel (xlsx)',
    reportDownloadSuccessBanner: '.govuk-notification-banner--success',
    requestAnotherReportLink: 'Return to the report form',
    checkStatusButton: 'Check status'
  }
}

export function getCattleImportsSelectors(
  env: TestEnv
): CattleImportsSelectors {
  return cattleImportsSelectorsByEnv[env]
}
