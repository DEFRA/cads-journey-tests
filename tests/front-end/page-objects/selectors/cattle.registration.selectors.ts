import type { TestEnv } from '../../../../configs/env'

type CattleRegistrationSelectors = {
  yearDropdown: string
  downloadButton: string
  downloadAsExcelButton: string
  reportDownloadSuccessBanner: string
  requestAnotherReportLink: string
  checkStatusButton: string
}

const cattleRegistrationSelectorsByEnv: Record<
  TestEnv,
  CattleRegistrationSelectors
> = {
  docker: {
    yearDropdown: '#year',
    downloadButton: 'Request report',
    downloadAsExcelButton: 'Download as Excel (xlsx)',
    reportDownloadSuccessBanner: '.govuk-notification-banner--success',
    requestAnotherReportLink: 'Return to the report form',
    checkStatusButton: 'Check status'
  },
  local: {
    yearDropdown: '#year',
    downloadButton: 'Request report',
    downloadAsExcelButton: 'Download as Excel (xlsx)',
    reportDownloadSuccessBanner: '.govuk-notification-banner--success',
    requestAnotherReportLink: 'Return to the report form',
    checkStatusButton: 'Check status'
  },
  dev: {
    yearDropdown: '#year',
    downloadButton: 'Request report',
    downloadAsExcelButton: 'Download as Excel (xlsx)',
    reportDownloadSuccessBanner: '.govuk-notification-banner--success',
    requestAnotherReportLink: '.govuk-notification-banner__link',
    checkStatusButton: 'Check status'
  },
  test: {
    yearDropdown: '#year',
    downloadButton: 'Request report',
    downloadAsExcelButton: 'Download as Excel (xlsx)',
    reportDownloadSuccessBanner: '.govuk-notification-banner--success',
    requestAnotherReportLink: 'Return to the report form',
    checkStatusButton: 'Check status'
  },
  'ext-test': {
    yearDropdown: '#year',
    downloadButton: 'Request report',
    downloadAsExcelButton: 'Download as Excel (xlsx)',
    reportDownloadSuccessBanner: '.govuk-notification-banner--success',
    requestAnotherReportLink: 'Return to the report form',
    checkStatusButton: 'Check status'
  }
}

export function getCattleRegistrationSelectors(
  env: TestEnv
): CattleRegistrationSelectors {
  return cattleRegistrationSelectorsByEnv[env]
}
