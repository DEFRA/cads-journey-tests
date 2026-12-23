import type { TestEnv } from '../../../../configs/env'

type DashboardSelectors = {
  breadcrumbs: string
  reports: string
  reportTitles: string
  gbStatsReports: string
  cadsGbReports: string
  demoReports: string
}

const dashboardSelectorsByEnv: Record<TestEnv, DashboardSelectors> = {
  docker: {
    breadcrumbs: '.govuk-breadcrumbs__list-item',
    reports: '.govuk-summary-card__title',
    reportTitles: 'report-item-title',
    gbStatsReports: 'GB Statistical Reports',
    cadsGbReports: 'CADS GB Reports',
    demoReports: 'DEMO Reports'
  },
  local: {
    breadcrumbs: '.govuk-breadcrumbs__list-item',
    reports: '.govuk-summary-card__title',
    reportTitles: 'report-item-title',
    gbStatsReports: 'GB Statistical Reports',
    cadsGbReports: 'CADS GB Reports',
    demoReports: 'DEMO Reports'
  },
  dev: {
    breadcrumbs: '.govuk-breadcrumbs__list-item',
    reports: '.govuk-summary-card__title',
    reportTitles: 'report-item-title',
    gbStatsReports: 'GB Statistical Reports',
    cadsGbReports: 'CADS GB Reports',
    demoReports: 'DEMO Reports'
  },
  test: {
    breadcrumbs: '.govuk-breadcrumbs__list-item',
    reports: '.govuk-summary-card__title',
    reportTitles: 'report-item-title',
    gbStatsReports: 'GB Statistical Reports',
    cadsGbReports: 'CADS GB Reports',
    demoReports: 'DEMO Reports'
  },
  'ext-test': {
    breadcrumbs: '.govuk-breadcrumbs__list-item',
    reports: '.govuk-summary-card__title',
    reportTitles: 'report-item-title',
    gbStatsReports: 'GB Statistical Reports',
    cadsGbReports: 'CADS GB Reports',
    demoReports: 'DEMO Reports'
  }
}

export function getDashboardSelectors(env: TestEnv): DashboardSelectors {
  return dashboardSelectorsByEnv[env]
}
