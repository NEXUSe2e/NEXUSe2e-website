import { expect, test } from '@playwright/test'

// Hash router: every page is reached via "/#/<path>". New pages use the dark theme, old pages the light theme.
const pages = [
  { name: 'overview', path: '/#/' },
  { name: 'new-home', path: '/#/new' },
  { name: 'new-solutions', path: '/#/solutions' },
  { name: 'new-docs-overview', path: '/#/new/docs/overview' },
  { name: 'new-docs-routes', path: '/#/new/docs/concepts/routes' },
  { name: 'new-docs-client-auth', path: '/#/new/docs/configuration/client-auth' },
  { name: 'new-changelog', path: '/#/changelog' },
  { name: 'new-contact', path: '/#/new/contact' },
  { name: 'old-home', path: '/#/home' },
  { name: 'old-solution', path: '/#/solution' }
]

for (const { name, path } of pages) {
  test(name, async ({ page }) => {
    await page.goto(path)
    await page.locator('.v-main').first().waitFor()
    await page.waitForLoadState('networkidle')
    await page.evaluate(() => document.fonts.ready)
    await expect(page).toHaveScreenshot(`${name}.png`, { fullPage: true })
  })
}
