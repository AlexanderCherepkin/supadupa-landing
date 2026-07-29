import { test, expect } from '@playwright/test'

test.describe('Contact form', () => {
  test('submits contact form with valid data', async ({ page }) => {
    // Intercept backend contact submission so the test does not require SMTP.
    await page.route('**/api/contact', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ ok: true, message: 'Thanks! We will be in touch.' }),
      })
    })

    await page.goto('/')
    await page.locator('#contact-form').scrollIntoViewIfNeeded()

    await page.fill('#contact-name', 'Playwright Test')
    await page.fill('#contact-email', 'playwright@example.com')
    await page.fill('#contact-phone', '+31 53 234 0188')
    await page.fill('#contact-organization', 'Supa Dupa QA')
    await page.fill('#contact-message', 'This is an automated end-to-end test message.')
    await page.check('#contact-consent')

    const submitButton = page.locator('#contact-form').getByRole('button', { name: /send message/i })
    await submitButton.click()

    await expect(page.locator('#contact-form')).toContainText(/Thanks|touch/i, { timeout: 5000 })
  })

  test('shows validation errors for empty required fields', async ({ page }) => {
    await page.goto('/')
    await page.locator('#contact-form').scrollIntoViewIfNeeded()

    await page.fill('#contact-name', '')
    await page.fill('#contact-email', 'not-an-email')
    await page.locator('#contact-form').getByRole('button', { name: /send message/i }).click()

    await expect(page.locator('#contact-form')).toContainText(/Please enter your name|Please enter a valid email address/i)
  })

  test('honeypot field is hidden and not filled by real user', async ({ page }) => {
    await page.goto('/')
    await page.locator('#contact-form').scrollIntoViewIfNeeded()

    const honeypot = page.locator('#contact-website')
    await expect(honeypot).toHaveCount(1)
    await expect(honeypot).toHaveAttribute('tabindex', '-1')
    // The input is inside an absolute-offscreen wrapper; ensure it is not tabbable or visible to users.
    const bbox = await honeypot.boundingBox()
    expect(bbox?.x).toBeLessThan(-9000)
  })
})
