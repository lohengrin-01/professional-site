import { mkdir, writeFile } from 'node:fs/promises'
import { chromium } from 'playwright-core'
import { createServer, loadEnv } from 'vite'

const env = loadEnv('production', process.cwd(), 'CV_')
const server = await createServer({
  server: { middlewareMode: true, hmr: false, watch: null },
  appType: 'custom',
})
let browser
try {
  const { renderCV } = await server.ssrLoadModule('/scripts/ResumeDocument.tsx')
  browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'chrome' })
  const page = await browser.newPage()
  await page.emulateMedia({ media: 'print' })
  await mkdir('src/generated', { recursive: true })
  const output = []
  for (const lang of ['en', 'es']) {
    const city = [env.CV_CITY, env['CV_COUNTRY_' + lang.toUpperCase()]].filter(Boolean).join(', ')
    await page.setContent(renderCV(lang, city, env.CV_PHONE))
    await page.evaluate(() => document.fonts.ready)
    const pdf = await page.pdf({ format: 'A4', printBackground: true, tagged: true })
    const pages = pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length
    if (pages !== 1)
      throw new Error(lang + ' CV must fit one page. Review the content before publishing.')
    output.push([lang, pdf])
  }
  for (const [lang, pdf] of output) {
    await writeFile('src/generated/' + lang + '.pdf', pdf)
    console.log(lang + ' CV · 1 page')
  }
} finally {
  await browser?.close()
  await server.close()
}
