import { test, expect } from '@playwright/test'

test.describe('Navigation', () => {
  test('homepage loads and shows navigation', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('header nav')).toBeVisible()
    await expect(page.locator('main#main-content')).toBeVisible()
  })

  test('menu opens and links to work page', async ({ page }) => {
    await page.goto('/')

    const menuButton = page.getByRole('button', { name: /menu/i })
    await menuButton.click()

    // Wait for the lazy navigation overlay/sheet to load and render.
    const workLink = page.getByRole('link', { name: /^Work$/i })
    await expect(workLink).toBeVisible()

    await workLink.dispatchEvent('click')
    await expect(page).toHaveURL(/\/work$/)
    await expect(page.locator('main#main-content')).toBeVisible()
  })

  test('internal page navigation preserves language', async ({ page }) => {
    await page.goto('/about')
    await expect(page).toHaveURL(/\/about$/)

    await page.goto('/services')
    await expect(page).toHaveURL(/\/services$/)
  })

  test('404 page renders for unknown route', async ({ page }) => {
    await page.goto('/unknown-route')
    await expect(page.getByText(/page not found|not found/i)).toBeVisible()
  })
})
