import assert from 'node:assert/strict'

export async function checkStudies(page, base) {
  await page.goto(base + '#projects/events')
  await page.reload()
  await page.waitForSelector('main ol')
  const catalog = page.locator('#projects main')
  const back = page.locator('main a[href="#projects"]').first()
  await back.press('Enter')
  await catalog.waitFor()
  const paths = await catalog
    .locator('article')
    .evaluateAll((cards) => cards.map((card) => card.querySelector('a').hash))
  assert.equal(new Set(paths).size, paths.length)
  const repos = {
    '#projects/predictive': [
      'churn-prediction-project',
      'credit-risk-scoring-project',
      'car_price_prediction',
    ],
    '#projects/fraudwatch': ['fraudwatch'],
  }
  for (const lang of ['en', 'es']) {
    if (lang === 'es') await page.locator('header button').click()
    const filter = catalog.locator('button').nth(1)
    await filter.press('Enter')
    await catalog.locator('article a').first().press('Enter')
    await page.waitForSelector('main ol')
    await back.press('Enter')
    await catalog.waitFor()
    assert.equal(await filter.getAttribute('aria-pressed'), 'true')
    await catalog.locator('button').first().press('Enter')
    for (const [i, path] of paths.entries()) {
      await catalog
        .locator('a[href="' + path + '"]')
        .first()
        .press('Enter')
      await page.waitForSelector('main ol')
      assert.equal(new URL(page.url()).hash, path)
      assert.equal(await page.locator('html').getAttribute('lang'), lang)
      const title = await page.locator('h1').innerText()
      assert.ok((await page.title()).includes(title))
      assert.deepEqual(
        await page
          .locator('main a[href^="https://github.com/"]')
          .evaluateAll((links) => links.map((a) => a.href)),
        (repos[path] ?? []).map((name) => 'https://github.com/lohengrin-01/' + name),
      )
      for (const width of [320, 390, 768, 1024, 1280]) {
        await page.setViewportSize({ width, height: 900 })
        assert.equal(
          await page.evaluate(() => document.documentElement.scrollWidth),
          width,
          path + ' ' + lang + ' ' + width,
        )
      }
      if (i === 0) {
        await page.locator('main [rel=next]').press('Enter')
        await page.waitForURL('**/' + paths[1])
        await page.locator('main [rel=prev]').press('Enter')
        await page.waitForURL('**/' + path)
        await page.locator('header a[href="' + path + '/contact"]').press('Enter')
        await page.waitForURL('**/' + path + '/contact')
        await page.locator('footer a[href="' + path + '"]').press('Enter')
        await page.waitForURL('**/' + path)
      }
      await back.press('Enter')
      await catalog.waitFor()
    }
    await page.locator('nav a[href="#home"]').press('Enter')
    await page.locator('#home article a[href^="#projects/"]').first().press('Enter')
    await page.waitForSelector('main ol')
    await back.press('Enter')
    await catalog.waitFor()
    console.log(paths.length, 'case studies OK', lang)
  }
  await page.goto(base + '#projects/unknown')
  await page.waitForSelector('main h1')
  assert.equal(await page.locator('main h1').innerText(), 'Proyecto no encontrado')
  await back.press('Enter')
  await catalog.waitFor()
}
