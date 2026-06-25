import puppeteer from 'puppeteer-core'
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const b = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
  args: ['--no-sandbox', '--ignore-gpu-blocklist', '--enable-gpu', '--use-angle=d3d11'],
  defaultViewport: { width: 1000, height: 700 },
})
const p = await b.newPage()
const logs = []
p.on('console', (m) => logs.push(`[${m.type()}] ${m.text()}`))
p.on('pageerror', (e) => logs.push(`[PAGEERR] ${e.message}`))
try {
  await p.goto('http://localhost:5173', { waitUntil: 'networkidle2', timeout: 60000 })
  await p.waitForFunction(() => !!window.__bs, { timeout: 20000 }).catch(() => {})
  await new Promise((r) => setTimeout(r, 1500))

  const rafRuns = await p.evaluate(
    () =>
      new Promise((res) => {
        let c = 0
        const t = () => {
          c++
          if (c < 6) requestAnimationFrame(t)
          else res(c)
        }
        requestAnimationFrame(t)
        setTimeout(() => res(c), 1500)
      })
  )

  const dive = await p.evaluate(async () => {
    const s = window.__bs.getState()
    s.enterSection('prayer', 'anxiety')
    await new Promise((r) => setTimeout(r, 2300))
    const st = window.__bs.getState()
    return {
      phase: st.phase,
      contentShow: !!document.querySelector('.content.show'),
      camZ: window.__r3f?.camera?.position?.z?.toFixed?.(2),
      hasR3f: !!window.__r3f,
    }
  })

  const theme = await p.evaluate(async () => {
    const s = window.__bs.getState()
    s.setIdle()
    await new Promise((r) => setTimeout(r, 300))
    const bgBefore = window.__r3f?.scene?.background?.getHexString?.()
    s.toggleTheme()
    await new Promise((r) => setTimeout(r, 600))
    return {
      theme: window.__bs.getState().theme,
      bgBefore,
      bgAfter: window.__r3f?.scene?.background?.getHexString?.(),
      sceneChildren: window.__r3f?.scene?.children?.length,
    }
  })

  // theme is now light + idle; capture what it actually renders
  await new Promise((r) => setTimeout(r, 1200))
  await p.screenshot({ path: 'tools/diag-light.png' })

  console.log('RAF_FRAMES', rafRuns)
  console.log('DIVE', JSON.stringify(dive))
  console.log('THEME', JSON.stringify(theme))
  console.log('CONSOLE:\n' + logs.slice(-40).join('\n'))
} catch (e) {
  console.error('DIAG ERROR', e.message)
} finally {
  await b.close()
}
