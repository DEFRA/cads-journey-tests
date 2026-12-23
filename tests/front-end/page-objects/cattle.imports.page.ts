import { BasePage } from './base.page'
import { Locator, Page } from '@playwright/test'
import { getEnv } from '../../../configs/env'
import { getCattleImportsSelectors } from './selectors/cattle.imports.selectors'

export class CattleImportsPage extends BasePage {
  public readonly yearDropdown: Locator
  public readonly monthDropdown: Locator
  public readonly downloadButton: Locator
  public readonly downloadAsExcelButton: Locator
  public readonly reportDownloadSuccessBanner: Locator
  public readonly requestAnotherReportLink: Locator
  public readonly checkStatusButton: Locator

  constructor(page: Page) {
    super(page)
    const env = getEnv()
    const selectors = getCattleImportsSelectors(env)
    this.yearDropdown = page.locator(selectors.yearDropdown)
    this.monthDropdown = page.locator(selectors.monthDropdown)
    this.downloadButton = page.getByRole('button', {
      name: selectors.downloadButton
    })
    this.downloadAsExcelButton = page.getByRole('button', {
      name: selectors.downloadAsExcelButton
    })
    this.reportDownloadSuccessBanner = page.locator(
      selectors.reportDownloadSuccessBanner
    )
    this.requestAnotherReportLink = page.getByRole('link', {
      name: selectors.requestAnotherReportLink
    })
    this.checkStatusButton = page.getByRole('button', {
      name: selectors.checkStatusButton
    })
  }
}
