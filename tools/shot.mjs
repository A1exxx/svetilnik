// Reliable screenshots of the WebGL app via system Chrome (preview_screenshot hangs on the render loop).
// Usage: node tools/shot.mjs <outPath> [action] [theme] [width] [height]
//   action: '' | 'inside:<topicId>' | 'diving:<topicId>'
//   theme:  'dark' (default) | 'light'
import puppeteer from 'puppeteer-core'

const [, , outPath = 'tools/shot.png', action = '', theme = 'dark', w = '1280', h = '820'] = process.argv
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
  args: ['--no-sandbox', '--hide-scrollbars', '--ignore-gpu-blocklist', '--enable-gpu', '--use-angle=d3d11'],
  defaultViewport: { width: +w, height: +h, deviceScaleFactor: 1 },
})

try {
  const page = await browser.newPage()
  await page.goto('http://localhost:5173', { waitUntil: 'networkidle2', timeout: 60000 })

  // wait for the app store to be ready (also clears past any dep-optimize reload)
  const ready = await page
    .waitForFunction(() => !!window.__bs, { timeout: 20000 })
    .then(() => true)
    .catch(() => false)
  if (!ready) console.error('WARN: window.__bs not present — build error or app crash')

  await new Promise((r) => setTimeout(r, 1200)) // fonts + first WebGL render

  if (ready && theme === 'light') {
    await page.evaluate(() => {
      const s = window.__bs.getState()
      if (s.theme === 'dark') s.toggleTheme()
    })
    await new Promise((r) => setTimeout(r, 2600))
  }

  if (ready && action.startsWith('inside:')) {
    const t = action.split(':')[1]
    await page.evaluate((t) => window.__bs.getState().enterSection('prayer', t), t)
    await new Promise((r) => setTimeout(r, 2000))
  } else if (ready && action.startsWith('diving:')) {
    const t = action.split(':')[1]
    await page.evaluate((t) => window.__bs.getState().enterSection('prayer', t), t)
    await new Promise((r) => setTimeout(r, 650))
  }

  await new Promise((r) => setTimeout(r, 250))
  await page.screenshot({ path: outPath })
  console.log('OK saved', outPath, ready ? '' : '(NO STORE)')
} catch (e) {
  console.error('SHOT ERROR', e.message)
  process.exitCode = 1
} finally {
  await browser.close()
}
