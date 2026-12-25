import assert from 'node:assert/strict'
import test from 'node:test'
import { capture, checkoutRevision, radiantPackage, track, withSite } from './site.ts'

test('sidebar, search, mobile navigation, missing pages, deployment metadata and llms.txt', async () => {
  await withSite(async (baseURL, browser) => {
    const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })
    const errors = track(page)
    // One request at a time takes most of this test against a deployed site.
    const assertReachable = async (links: (string | null)[]) => {
      const queue = [...links]
      await Promise.all(
        Array.from({ length: 16 }, async () => {
          for (let link = queue.shift(); link !== undefined; link = queue.shift()) {
            assert.equal((await page.request.get(`${baseURL}${link}`)).status(), 200, link ?? '')
          }
        })
      )
    }
    try {
      await capture(page, 'navigation', async () => {
        await page.goto(`${baseURL}/docs/getting-started/`)
        const nav = page.getByRole('navigation', { name: 'Documentation', exact: true })
        const links = await nav
          .locator('a[href]')
          .evaluateAll(nodes => nodes.map(node => node.getAttribute('href')))
        const overlays = nav
          .locator('details')
          .filter({ has: page.locator('summary').filter({ hasText: /^Overlays$/ }) })
        await nav
          .locator('summary')
          .filter({ hasText: /^Overlays$/ })
          .click()
        await overlays.getByRole('link', { name: 'Dialog', exact: true }).waitFor()
        await assertReachable(links)

        await page.keyboard.press('Control+k')
        const search = page.getByRole('dialog', { name: 'Search documentation', exact: true })
        await search
          .getByRole('combobox', { name: 'Search documentation', exact: true })
          .fill('Button')
        await search
          .getByRole('group', { name: 'Actions', exact: true })
          .getByRole('option', { name: 'Button', exact: true })
          .click()
        await search.waitFor({ state: 'hidden' })
        await page.waitForURL(url => url.pathname === '/docs/button/')

        await page.setViewportSize({ width: 390, height: 800 })
        await page.getByRole('button', { name: 'Browse documentation', exact: true }).click()
        const menu = page.getByRole('dialog', { name: 'Documentation', exact: true })
        await menu.getByRole('link', { name: 'Button', exact: true }).waitFor()
        await menu
          .locator('summary')
          .filter({ hasText: /^Choices$/ })
          .click()
        const mobile = await menu
          .locator('a[href]')
          .evaluateAll(nodes => nodes.map(node => node.getAttribute('href')))
        assert.ok(mobile.includes('/docs/select/'))
        await assertReachable(mobile)
        await menu.getByRole('link', { name: 'Select', exact: true }).click()
        await page.waitForURL('**/docs/select/')
        await menu.waitFor({ state: 'hidden' })

        await page.goto(baseURL)
        const directory = page.getByRole('region', { name: /^Components/ })
        const filter = directory.getByRole('searchbox', { name: 'Filter components' })
        await filter.fill('charts')
        await directory.getByRole('link', { name: 'Charts', exact: true }).click()
        await page.waitForURL('**/docs/charts/')
        const trigger = page.getByRole('button', { name: 'Browse documentation' })
        await trigger.click()
        const current = menu.getByRole('link', { name: 'Charts', exact: true })
        await current.waitFor()
        await page.waitForFunction(() => {
          const nav = document.querySelector('dialog[open] nav')
          const active = nav?.querySelector('[aria-current="page"]')?.getBoundingClientRect()
          const box = nav?.getBoundingClientRect()
          return active && box && active.top >= box.top && active.bottom <= box.bottom
        })
        await page.keyboard.press('Escape')
        await menu.waitFor({ state: 'hidden' })
        await page.getByRole('button', { name: 'Display settings' }).click()
        await page.getByLabel('Preview theme', { exact: true }).selectOption('editorial')
        await page.getByLabel('Preview mode', { exact: true }).selectOption('light')
        await page.keyboard.press('Escape')
        await page
          .locator('.demo-stage[data-rad-theme="editorial"][data-rad-mode="light"]')
          .waitFor()
        await page.getByRole('button', { name: 'Reset preview' }).click()
        await page.locator('.demo-stage[data-rad-theme="editorial"]').waitFor()
        await page.goto(`${baseURL}/docs/button/`)
        await page
          .locator('.demo-stage[data-rad-theme="editorial"][data-rad-mode="light"]')
          .waitFor()

        const deployment = await (await page.request.get(`${baseURL}/deployment.json`)).json()
        assert.equal(deployment.revision, checkoutRevision())
        assert.equal(deployment.radiantVersion, radiantPackage.version)
        assert.equal(deployment.schemaVersion, 1)
        assert.equal(deployment.candidate, radiantPackage.candidate)
        assert.equal(deployment.experimental, true)

        const llms = await (await page.request.get(`${baseURL}/llms.txt`)).text()
        assert.match(llms, /^# Radiant agent catalog\n\n> [^\n]*not React exports/)
        assert.match(llms, /## Design rules\n[\s\S]*### Button\n[\s\S]*- Avoid: /)

        assert.equal(errors.length, 0)
        const missing = await page.goto(`${baseURL}/docs/missing/`)
        assert.equal(missing?.status(), 404)
        assert.equal(
          await page.getByRole('heading', { name: 'Page not found', exact: true }).count(),
          1
        )
        assert.ok(errors.every(error => error.includes('404')))
      })
    } finally {
      await page.close()
    }
  })
})
