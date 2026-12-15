import { checkStudies } from './case-studies.mjs'
import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import { createServer } from 'vite'

async function checkProjects(page, lang) {
  const catalog = page.locator('#projects main')
  const filters = catalog.getByRole('group').getByRole('button')
  const cards = catalog.locator('article')
  const total = await cards.count()
  assert.ok(total > 0)
  assert.equal(await page.locator('nav [aria-current]').getAttribute('href'), '#projects')
  for (const width of [320, 390, 768, 1024, 1280]) {
    await page.setViewportSize({ width, height: 900 })
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width)
    if (process.env.CAPTURE && [390, 1280].includes(width)) {
      await page.evaluate(() => Promise.all([...document.images].map((img) => img.decode())))
      await page.screenshot({
        path: 'node_modules/.tmp/projects-' + lang + width + '.png',
        fullPage: true,
      })
    }
  }
  let sum = 0
  for (const button of (await filters.all()).slice(1)) {
    await button.press('Enter')
    assert.equal(await button.getAttribute('aria-pressed'), 'true')
    const count = await cards.count()
    assert.ok(count > 0 && count < total)
    assert.ok((await catalog.getByRole('status').innerText()).includes(count + ' / ' + total))
    sum += count
  }
  assert.equal(sum, total)
  await page.locator('header button').click()
  assert.equal(await filters.last().getAttribute('aria-pressed'), 'true')
  await page.locator('header button').click()
  await filters.first().press('Space')
  assert.equal(await cards.count(), total)
  for (const summary of await catalog.locator('summary').all()) {
    await summary.press('Enter')
    assert.equal(await catalog.locator('details[open]').count(), 1)
    await summary.press('Enter')
  }
  await page.locator('header a[href="#projects-contact"]').press('Enter')
  await page.waitForURL('**/#projects-contact')
  await page.locator('footer a[href="#projects"]').press('Enter')
  await page.waitForURL('**/#projects')
  await catalog.locator('a[href="#cv"]').press('Enter')
  await page.waitForSelector('#cv main')
}

const server = await createServer({ server: { host: '127.0.0.1', port: 0 } })
await server.listen()
let browser
try {
  browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'chrome' })
  const page = await browser.newPage({ reducedMotion: 'reduce', deviceScaleFactor: 0.65 })
  const errors = []
  page.setDefaultTimeout(5000)
  page.on('pageerror', (error) => errors.push(error))
  await page.goto(server.resolvedUrls.local[0])
  await page.waitForSelector('h1')
  await page.evaluate(() => document.fonts.ready)
  for (const lang of ['en', 'es']) {
    if (lang === 'es') await page.getByRole('button').click()
    assert.equal(await page.locator('html').getAttribute('lang'), lang)
    for (const width of [320, 390, 768, 1024, 1280]) {
      await page.setViewportSize({ width, height: 900 })
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      )
      assert.equal(overflow, 0, lang + ' ' + width)
      if (process.env.CAPTURE && [390, 1280].includes(width))
        await page.screenshot({
          path: 'node_modules/.tmp/' + lang + width + '.png',
          fullPage: true,
        })
    }
    await page.locator('nav a').first().focus()
    await page.keyboard.press('Tab')
    await page.keyboard.press('Enter')
    await page.waitForSelector('#projects main')
    await checkProjects(page, lang)
    await page.locator('nav a[href="#home"]').press('Enter')
    await page.locator('main a[href="#selected-work"]').press('Enter')
    await page.waitForURL('**/#selected-work')
    for (const img of await page.locator('article img').all()) {
      await img.scrollIntoViewIfNeeded()
      await img.evaluate((el) => el.decode())
    }
    const summary = page.locator('summary').first()
    await summary.press('Enter')
    assert.equal(await page.locator('details[open]').count(), 1)
    await summary.press('Enter')
    await page.locator('footer a[href="#home"]').press('Enter')
    await page.waitForURL('**/#home')
    await page.locator('main a[href="#cv"]').press('Enter')
    await page.waitForSelector('#cv main')
    assert.equal(await page.locator('nav [aria-current]').getAttribute('href'), '#cv')
    assert.equal(
      await page.locator('h1').textContent(),
      lang === 'es' ? 'Currículum vitae' : 'Curriculum Vitae',
    )
    assert.ok(await page.locator('ol > li').count())
    for (const width of [320, 390, 768, 1024, 1280]) {
      await page.setViewportSize({ width, height: 900 })
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width)
      if (process.env.CAPTURE && [390, 1280].includes(width)) {
        await page.screenshot({
          path: 'node_modules/.tmp/cv-' + lang + width + '.png',
          fullPage: true,
        })
      }
    }
    await page.evaluate(() => {
      window.print = () => {
        window.printRequested = true
      }
    })
    await page.locator('main button').press('Enter')
    assert.ok(await page.evaluate(() => window.printRequested))
    const pdf = await page.pdf({ format: 'A4' })
    assert.ok(pdf.length > 1000)
    await page.locator('main a[href="#cv-contact"]').press('Enter')
    await page.waitForURL('**/#cv-contact')
    await page.locator('footer a[href="#cv"]').press('Enter')
    await page.waitForURL('**/#cv')
    await page.locator('nav a[href="#projects"]').press('Enter')
    await page.waitForSelector('#projects main')
    await page.goBack()
    await page.waitForSelector('#cv main')
    await page.locator('nav a[href="#home"]').press('Enter')
    await page.waitForSelector('#home main')
    console.log(lang, 'OK')
  }
  await page.goto(server.resolvedUrls.local[0] + '#projects')
  await page.reload()
  await page.waitForSelector('#projects article')
  await page.goto(server.resolvedUrls.local[0] + '#cv')
  await page.reload()
  await page.waitForSelector('#cv main')
  await page.locator('header button').click()
  assert.equal(await page.locator('h1').textContent(), 'Currículum vitae')
  await checkStudies(page, server.resolvedUrls.local[0])
  assert.deepEqual(errors, [])
} finally {
  await browser?.close()
  await server.close()
}
