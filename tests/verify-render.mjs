// Exercise the production portfolio, including narrow phones and no JavaScript.
// npm run verify:render, or VERIFY_URL=http://localhost:3100 node tests/verify-render.mjs
import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { mkdir, writeFile } from 'node:fs/promises'
import { spawn } from 'node:child_process'
import { createServer } from 'node:net'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const shots = 'tests/shots'
const checks = []
let server
let browser
let base = process.env.VERIFY_URL
let serverOutput = ''
const check = (label, condition) => {
  assert.ok(condition, label)
  checks.push(label)
  console.log(`PASS ${label}`)
}

async function freePort() {
  const listener = createServer()
  await new Promise((resolve) => listener.listen(0, '127.0.0.1', resolve))
  const port = listener.address().port
  await new Promise((resolve) => listener.close(resolve))
  return port
}

async function waitForServer() {
  for (let attempt = 0; attempt < 90; attempt++) {
    if (server && server.exitCode !== null)
      throw new Error(`Server exited: ${serverOutput}`)
    try {
      if ((await fetch(base, { signal: AbortSignal.timeout(2000) })).ok) return
    } catch {
      /* Startup is still in progress. */
    }
    await new Promise((resolve) => setTimeout(resolve, 500))
  }
  throw new Error(`Server did not become ready: ${serverOutput}`)
}

try {
  await mkdir(shots, { recursive: true })
  if (!base) {
    const port = await freePort()
    base = `http://127.0.0.1:${port}`
    server = spawn(
      process.execPath,
      [
        require.resolve('next/dist/bin/next'),
        'start',
        '--hostname',
        '127.0.0.1',
        '-p',
        String(port),
      ],
      { stdio: ['ignore', 'pipe', 'pipe'], windowsHide: true },
    )
    server.stdout.on('data', (chunk) => {
      serverOutput += chunk
    })
    server.stderr.on('data', (chunk) => {
      serverOutput += chunk
    })
  }
  await waitForServer()
  const html = await (await fetch(base)).text()
  check(
    'all projects and contact details are in server-rendered HTML',
    [
      'MiniLang',
      'Fault-Tolerant Load Balancer',
      'AlgoRace',
      'NISHAD',
      'RateMyCourse',
      'roshanr@iitbhilai.ac.in',
    ].every((text) => html.includes(text)),
  )
  browser = await chromium.launch()
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
    permissions: ['clipboard-read', 'clipboard-write'],
  })
  const page = await context.newPage()
  const errors = []
  const badResponses = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  page.on('response', (response) => {
    if (response.status() >= 400)
      badResponses.push(`${response.status()} ${response.url()}`)
  })
  await page.goto(base, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await page.locator('.sculpture').evaluate((image) => image.decode())
  check(
    'new page title and hero are visible',
    (await page.title()).includes('Software Engineer') &&
      (await page.getByRole('heading', { level: 1 }).isVisible()),
  )
  check(
    'hero artwork loads without WebGL',
    (await page
      .locator('.sculpture')
      .evaluate((image) => image.naturalWidth > 0)) &&
      (await page.locator('canvas').count()) === 0,
  )
  await page.keyboard.press('Tab')
  check(
    'keyboard users can reach the skip link first',
    await page
      .getByRole('link', { name: 'Skip to content' })
      .evaluate((link) => link === document.activeElement),
  )
  await page.keyboard.press('Enter')
  check(
    'skip link moves focus to main content',
    await page
      .locator('main')
      .evaluate((main) => main === document.activeElement),
  )
  for (const [category, count] of [
    ['Systems', 2],
    ['Web apps', 1],
    ['Applied ML', 1],
    ['All work', 4],
  ]) {
    const button = page.getByRole('button', {
      name: category,
      exact: category !== 'All work',
    })
    await button.click()
    await page.waitForFunction(
      (expected) => document.querySelectorAll('.project').length === expected,
      count,
    )
    check(
      `${category} filter displays ${count} project(s)`,
      (await page.locator('.project').count()) === count &&
        (await button.getAttribute('aria-pressed')) === 'true',
    )
  }
  for (const id of ['minilang', 'load-balancer', 'algorace', 'nishad']) {
    const summary = page.locator(`#${id} summary`)
    await summary.focus()
    await page.keyboard.press('Enter')
    check(
      `${id} details open from the keyboard`,
      await page.locator(`#${id} .project-details-body`).isVisible(),
    )
    check(
      `${id} has working destination links`,
      (await page.locator(`#${id} .project-links a`).count()) > 0,
    )
    await page.keyboard.press('Enter')
  }
  await page.getByRole('button', { name: 'Copy email address' }).click()
  check(
    'email copy succeeds with accessible feedback',
    (await page.evaluate(() => navigator.clipboard.readText())) ===
      'roshanr@iitbhilai.ac.in' &&
      (await page.locator('.copy-feedback').innerText()) === 'Email copied',
  )
  await page.evaluate(() => {
    Object.defineProperty(navigator.clipboard, 'writeText', {
      configurable: true,
      value: async () => {
        throw new Error('Clipboard unavailable')
      },
    })
  })
  await page.getByRole('button', { name: 'Copy email address' }).click()
  check(
    'clipboard failure gives a usable fallback',
    (await page.locator('.copy-feedback').innerText()).includes(
      'Select the email',
    ),
  )
  const resume = await fetch(`${base}/roshan-resume.pdf`)
  check(
    'resume PDF is served successfully',
    resume.ok &&
      resume.headers.get('content-type')?.includes('application/pdf'),
  )
  check(
    'email link opens an email composer',
    (await page.locator('.email-link').getAttribute('href')) ===
      'mailto:roshanr@iitbhilai.ac.in',
  )
  check(
    'all internal navigation targets exist',
    await page.evaluate(() =>
      [...document.querySelectorAll('a[href^="#"]')].every((link) =>
        document.getElementById(link.getAttribute('href').slice(1)),
      ),
    ),
  )

  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: width < 600 ? 844 : 1000 })
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
    check(
      `no horizontal overflow at ${width}px`,
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    )
    if (width === 390 || width === 1440) {
      await page.waitForFunction(
        () => !document.querySelector('.navigation a[aria-current]'),
      )
      await page.screenshot({
        path: `${shots}/${width === 390 ? 'mobile' : 'desktop'}.png`,
        fullPage: true,
        animations: 'disabled',
      })
      await page.screenshot({
        path: `${shots}/${width === 390 ? 'mobile-hero' : 'hero'}.png`,
        animations: 'disabled',
      })
    }
  }
  check('returning home clears the active section highlight', await page.locator('.navigation a[aria-current]').count() === 0)
  await page.setViewportSize({ width: 390, height: 844 })
  const menuButton = page.getByRole('button', { name: 'Open menu' })
  await menuButton.click()
  check(
    'mobile navigation opens',
    await page.getByRole('navigation').isVisible(),
  )
  await page.keyboard.press('Escape')
  check(
    'Escape closes the mobile menu and restores focus',
    !(await page.getByRole('navigation').isVisible()) &&
      (await menuButton.evaluate(
        (button) => button === document.activeElement,
      )),
  )
  await menuButton.click()
  await page
    .getByRole('navigation')
    .getByRole('link', { name: 'About', exact: true })
    .click()
  check(
    'mobile navigation links close the menu and navigate',
    !(await page.getByRole('navigation').isVisible()) &&
      new URL(page.url()).hash === '#about',
  )

  await page.emulateMedia({ reducedMotion: 'reduce' })
  check(
    'reduced motion disables animation and smooth scrolling',
    await page.evaluate(
      () =>
        getComputedStyle(document.querySelector('.sculpture')).animationName ===
          'none' &&
        getComputedStyle(document.documentElement).scrollBehavior === 'auto',
    ),
  )
  const nojs = await browser.newPage({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  })
  await nojs.goto(base)
  check(
    'projects and email remain readable without JavaScript',
    (await nojs.locator('.project').count()) === 4 &&
      (await nojs.locator('.email-link').isVisible()),
  )
  await nojs.locator('#minilang summary').click()
  check(
    'native project details work without JavaScript',
    await nojs.locator('#minilang .project-details-body').isVisible(),
  )
  check(
    'no browser errors or failed asset requests',
    errors.length === 0 && badResponses.length === 0,
  )
  await writeFile(
    `${shots}/report.json`,
    JSON.stringify({ checks, errors, badResponses }, null, 2),
  )
  console.log(`\n${checks.length} portfolio checks passed.`)
} finally {
  if (browser) await browser.close()
  if (server && server.exitCode === null) {
    const exited = new Promise((resolve) => server.once('exit', resolve))
    server.kill()
    await exited
  }
}
