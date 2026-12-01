import { expect, test } from '@playwright/test'
import { ready, url } from '../starter/helpers'

/** Hyttimotors-specific journeys. The generic suite (tests/starter) covers routing, SEO, a11y and demo mode. */

test('home: the offer, the place and both contact actions are above the fold', async ({ page }) => {
  await page.goto(url('/'))
  await ready(page)
  await expect(page.locator('h1')).toHaveText('Perämoottorien ja moottorikelkkojen huolto Joensuussa')
  const hero = page.locator('section').first()
  const inquiry = hero.getByRole('link', { name: /Jätä huoltopyyntö/ })
  await expect(inquiry).toBeInViewport()
  await expect(inquiry).toHaveAttribute('href', /\/yhteystiedot(\?[^#]*)?#huoltopyynto$/)
  await expect(hero.getByRole('link', { name: /Soita/ })).toHaveAttribute('href', 'tel:+358504412093')
  await expect(page.locator('header a[href="tel:+358504412093"]')).toBeVisible()
})

test('inquiry form: the topic shows the one extra field that helps the workshop answer', async ({ page }) => {
  await page.goto(url('/yhteystiedot'))
  await ready(page)
  const machine = page.getByLabel(/Laitteen merkki, malli ja vuosimalli/)
  const product = page.getByLabel(/Tuote tai osanumero/)
  await expect(machine).toHaveCount(0)
  await expect(product).toHaveCount(0)

  await page.getByRole('radio', { name: 'Moottorikelkan huolto tai korjaus' }).check()
  await expect(machine).toBeVisible()
  await expect(product).toHaveCount(0)

  await page.getByRole('radio', { name: 'Varaosa tai myytävä tuote' }).check()
  await expect(product).toBeVisible()
  await expect(machine).toHaveCount(0)
})

test('items for sale: filters narrow the list and "Kysy tuotteesta" pre-fills the form', async ({ page }) => {
  await page.goto(url('/myytavat'))
  await ready(page)
  const cards = page.locator('main article')
  const all = await cards.count()
  expect(all).toBeGreaterThan(10)

  const sleds = page.getByRole('button', { name: /^Moottorikelkat/ })
  const sledCount = Number(await sleds.locator('span').innerText())
  await sleds.click()
  await expect(sleds).toHaveAttribute('aria-pressed', 'true')
  await expect(cards).toHaveCount(sledCount)

  await page.getByLabel('Näytä vain alennetut').check()
  expect(await cards.count()).toBeLessThanOrEqual(sledCount)

  const first = cards.first()
  const title = (await first.getByRole('heading').innerText()).trim()
  await first.getByRole('link', { name: /Kysy tuotteesta/ }).click()
  await expect(page).toHaveURL(/\/yhteystiedot\?.*#huoltopyynto$/)
  await ready(page)
  await expect(page.getByRole('radio', { name: 'Varaosa tai myytävä tuote' })).toBeChecked()
  const escaped = title.replace(/\s+/g, ' ').replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  await expect(page.getByLabel(/Tuote tai osanumero/)).toHaveValue(new RegExp(`^${escaped}`))
})

test('gallery: a photo opens in the viewer, Escape closes it and focus returns', async ({ page }) => {
  await page.goto(url('/yritys'))
  await ready(page)
  const trigger = page.getByRole('button', { name: /Avaa kuva/ }).first()
  await trigger.click()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  await expect(dialog.locator('img')).toBeVisible()
  // Modal controls (close, previous, next) show the pointer cursor (Master Prompt §15).
  const controls = dialog.getByRole('button')
  expect(await controls.count()).toBeGreaterThan(0)
  for (const cursor of await controls.evaluateAll((els) => els.map((el) => getComputedStyle(el).cursor))) expect(cursor).toBe('pointer')
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(trigger).toBeFocused()
})

test('published prices are shown on their service pages', async ({ page }) => {
  await page.goto(url('/palvelut/iskunvaimentimet'))
  await ready(page)
  await expect(page.locator('main')).toContainText('50 €')
  await page.goto(url('/palvelut/ecu-avainohjelmointi'))
  await ready(page)
  await expect(page.locator('main')).toContainText('80 €')
})

test('the illustrative snowmobile photo is credited with its source and licence', async ({ page }) => {
  await page.goto(url('/palvelut/moottorikelkat'))
  await ready(page)
  const caption = page.locator('main figcaption').first()
  await expect(caption).toContainText('Kuvituskuva')
  await expect(caption.getByRole('link', { name: /Manfred Werner/ })).toHaveAttribute('href', /commons\.wikimedia\.org/)
  await expect(caption.getByRole('link', { name: /CC BY-SA 3\.0/ })).toHaveAttribute('href', /creativecommons\.org\/licenses\/by-sa\/3\.0/)
})
