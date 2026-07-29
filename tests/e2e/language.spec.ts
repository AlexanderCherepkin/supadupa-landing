import { test, expect } from '@playwright/test'

async function openMobileMenu(page: any) {
  const menuButton = page.getByRole('button', { name: /open menu|menu openen/i })
  if (await menuButton.isVisible().catch(() => false)) {
    await menuButton.click()
  }
}

test.describe('Language switch', () => {
  test('switches from English to Dutch and back', async ({ page }) => {
    await page.goto('/')
    await expect(page).toHaveURL('/')

    const isMobile = page.viewportSize()?.width < 768
    if (isMobile) await openMobileMenu(page)

    const englishButton = page.getByRole('button', { name: 'English' })
    const dutchButton = page.getByRole('button', { name: 'Nederlands' })

    await expect(englishButton).toHaveClass(/text-supa-green/)
    await dutchButton.click()

    await expect(page).toHaveURL('/nl')

    if (isMobile) await openMobileMenu(page)
    await expect(dutchButton).toHaveClass(/text-supa-green/)

    // Verify Dutch content appears.
    await expect(page.locator('body')).toContainText(/Over ons|team|werk/i)

    if (isMobile) await openMobileMenu(page)
    await englishButton.click()
    await expect(page).toHaveURL('/')
  })

  test('internal page keeps Dutch prefix when switching language', async ({ page }) => {
    await page.goto('/about')
    const isMobile = page.viewportSize()?.width < 768
    if (isMobile) await openMobileMenu(page)
    await page.getByRole('button', { name: 'Nederlands' }).click()
    await expect(page).toHaveURL('/nl/about')
  })
})
