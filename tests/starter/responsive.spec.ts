import { expect, test } from '@playwright/test'
import { pages, ready, url } from './helpers'

/** Representative widths from the Master Prompt (§18). Runs in the desktop project only. */
const WIDTHS = [360, 390, 768, 1024, 1440]

test('no horizontal overflow at 360–1440 px on any page', async ({ page }) => {
  const problems: string[] = []
  for (const width of WIDTHS) {
    await page.setViewportSize({ width, height: 900 })
    for (const route of pages) {
      await page.goto(url(route.path))
      await ready(page)
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
      if (overflow > 0) problems.push(`${route.path} @ ${width}px overflows by ${overflow}px`)
    }
  }
  expect(problems).toEqual([])
})

test('the viewport meta tag allows zooming', async ({ page }) => {
  await page.goto(url('/'))
  const content = await page.locator('meta[name="viewport"]').getAttribute('content')
  expect(content).toContain('width=device-width')
  expect(content).not.toMatch(/user-scalable\s*=\s*no|maximum-scale\s*=\s*1(\.0)?\b/)
})
