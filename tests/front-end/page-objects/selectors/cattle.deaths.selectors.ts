import type { TestEnv } from '../../../../configs/env'

type CattleDeathsSelectors = {
  yearDropdown: string
  downloadButton: string
  reportDownloadSuccessBanner: string
  requestAnotherReportLink: string
  checkStatusButton: string
}

const cattleDeathsSelectorsByEnv: Record<TestEnv, CattleDeathsSelectors> = {
  docker: {
    yearDropdown: '#year',
    downloadButton: 'Request report',
    reportDownloadSuccessBanner: '.govuk-notification-banner--success',
    requestAnotherReportLink: '.govuk-notification-banner__link',
    checkStatusButton: 'Check status'
  },
  local: {
    yearDropdown: '#year',
    downloadButton: 'Request report',
    reportDownloadSuccessBanner: '.govuk-notification-banner--success',
    requestAnotherReportLink: '.govuk-notification-banner__link',
    checkStatusButton: 'Check status'
  },
  dev: {
    yearDropdown: '#year',
    downloadButton: 'Request report',
    reportDownloadSuccessBanner: '.govuk-notification-banner--success',
    requestAnotherReportLink: '.govuk-notification-banner__link',
    checkStatusButton: 'Check status'
  },
  test: {
    yearDropdown: '#year',
    downloadButton: 'Request report',
    reportDownloadSuccessBanner: '.govuk-notification-banner--success',
    requestAnotherReportLink: '.govuk-notification-banner__link',
    checkStatusButton: 'Check status'
  },
  'ext-test': {
    yearDropdown: '#year',
    downloadButton: 'Request report',
    reportDownloadSuccessBanner: '.govuk-notification-banner--success',
    requestAnotherReportLink: '.govuk-notification-banner__link',
    checkStatusButton: 'Check status'
  }
}

export function getCattleDeathsSelectors(env: TestEnv): CattleDeathsSelectors {
  return cattleDeathsSelectorsByEnv[env]
}
