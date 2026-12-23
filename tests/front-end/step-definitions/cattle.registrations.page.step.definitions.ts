import * as fs from 'fs'
import * as os from 'os'
import * as path from 'path'
import { CattleRegistrationsPage } from '../page-objects/cattle.registrations.page'
import { HomePage } from '../page-objects/home.page'
import { DashboardPage, REPORT_TITLES } from '../page-objects/dashboard.page'
import { Download, expect } from '@playwright/test'

export class CattleRegistrationsPageStepDefinitions {
  private readonly cattleRegistrationsPage: CattleRegistrationsPage
  private readonly homePage: HomePage
  private readonly dashboardPage: DashboardPage
  private download?: Download
  private downloadPath?: string

  constructor(
    cattleRegistrationsPage: CattleRegistrationsPage,
    homePage: HomePage,
    dashboardPage: DashboardPage
  ) {
    this.cattleRegistrationsPage = cattleRegistrationsPage
    this.homePage = homePage
    this.dashboardPage = dashboardPage
  }

  async INaviagteToCattleRegistrationsPage() {
    await this.cattleRegistrationsPage.goto('/')
    await this.homePage.dashboardTab.click()
    await this.dashboardPage.gbStatsReports.click()
    await this.dashboardPage
      .getReport(REPORT_TITLES.GB_CATTLE_REGISTRATIONS)
      .click()
  }

  async IDownloadTheReport() {
    await this.cattleRegistrationsPage.yearDropdown.selectOption('2025')
    await this.cattleRegistrationsPage.downloadButton.click()
    const downloadPromise = this.cattleRegistrationsPage.page.waitForEvent(
      'download',
      { timeout: 30000 }
    )
    await this.cattleRegistrationsPage.downloadAsExcelButton.waitFor({
      state: 'visible'
    })
    await this.cattleRegistrationsPage.downloadAsExcelButton.click()
    this.download = await downloadPromise
    this.downloadPath = path.join(
      os.tmpdir(),
      `cads-download-${Date.now()}-${this.download.suggestedFilename()}`
    )
    await this.download.saveAs(this.downloadPath)
  }

  async TheReportDownloadedSuccessfully() {
    if (!this.downloadPath) {
      throw new Error('Download should be saved in IDownloadTheReport')
    }
    expect(fs.existsSync(this.downloadPath)).toBe(true)
    await expect(this.cattleRegistrationsPage.downloadButton).toBeHidden()
    if (this.cattleRegistrationsPage.isCDPEnvironment) {
      await this.cattleRegistrationsPage.page.waitForTimeout(3000)
    }
    await this.cattleRegistrationsPage.requestAnotherReportLink.click()
    await expect(this.cattleRegistrationsPage.downloadButton).toBeEnabled()
  }
}
