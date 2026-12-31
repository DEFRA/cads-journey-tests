import { test } from '../../fixtures/test.fixture'

test.describe('Sign Out Journey Tests @UI', () => {
  // Use a private session. Signing out ends the session, which must not be
  // the one shared by the tests running in parallel.
  test.use({ storageState: { cookies: [], origins: [] } })

  test(
    'Sign out from the application',
    {
      tag: ['@Smoke']
    },
    async ({
      loginPageStepDefinitions,
      dashboardPageStepDefinitions,
      signOutPageStepDefinitions
    }) => {
      await loginPageStepDefinitions.INaviagteToLoginPage()
      await loginPageStepDefinitions.ILoginWithValidCredentials(
        process.env.CADS_MIP_FRONTEND_USERNAME!,
        process.env.CADS_MIP_FRONTEND_PASSWORD!
      )
      await dashboardPageStepDefinitions.IHaveLandedOnTheDashboardPage()
      await signOutPageStepDefinitions.ISignedOutSuccessfullyFromTheApplication()
    }
  )
})
