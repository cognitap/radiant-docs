import assert from 'node:assert/strict'
import test from 'node:test'
import { capture, track, withSite } from './site.ts'

test('Tooltip describes a working action and resets independently', async () => {
  await withSite(async (baseURL, browser) => {
    const page = await browser.newPage({ viewport: { width: 320, height: 800 } })
    const errors = track(page)
    try {
      await capture(page, 'tooltip-action', async () => {
        await page.goto(`${baseURL}/docs/tooltip/`)
        const demo = page.getByRole('region', { name: 'Save a draft', exact: true })
        const trigger = demo.getByRole('button', { name: 'Save draft', exact: true })
        const tip = demo.getByRole('tooltip')
        await trigger.and(page.locator(':enabled')).waitFor()
        assert.equal(await page.locator('.demo-stage').count(), 1)
        await trigger.focus()
        await tip.getByText('You can keep editing after saving.', { exact: true }).waitFor()
        assert.equal(await trigger.getAttribute('aria-expanded'), null)
        assert.equal(await trigger.getAttribute('aria-describedby'), await tip.getAttribute('id'))
        await page.keyboard.press('Escape')
        await tip.waitFor({ state: 'hidden' })
        assert.equal(await trigger.evaluate(node => node === document.activeElement), true)
        await trigger.press('Enter')
        await demo.getByText('Draft saved locally.', { exact: true }).waitFor()
        await demo.getByRole('button', { name: 'Reset preview', exact: true }).click()
        await demo.getByText('Unsaved draft.', { exact: true }).waitFor()
        await demo.getByText('View source', { exact: true }).click()
        await demo
          .getByRole('button', { name: 'Copy tooltip/TooltipExample.tsx', exact: true })
          .waitFor()
        assert.deepEqual(errors, [])
      })
    } finally {
      await page.close()
    }
  })
})

test('Menu commands update local state, close, and reset', async () => {
  await withSite(async (baseURL, browser) => {
    const page = await browser.newPage()
    const errors = track(page)
    try {
      await capture(page, 'menu-commands', async () => {
        await page.goto(`${baseURL}/docs/menu/`)
        const demo = page.getByRole('region', { name: 'Manage project files', exact: true })
        const trigger = demo.getByRole('button', { name: 'File actions', exact: true })
        await page.waitForFunction(
          () => !document.querySelector<HTMLButtonElement>('.demo-heading button')?.disabled
        )
        await trigger.focus()
        await page.keyboard.press('ArrowDown')
        const duplicate = demo.getByRole('menuitem', { name: 'Duplicate', exact: true })
        await duplicate.waitFor({ state: 'visible' })
        assert.equal(await duplicate.evaluate(node => node === document.activeElement), true)
        await page.keyboard.press('End')
        assert.equal(await page.locator(':focus').getAttribute('aria-disabled'), 'true')
        await page.keyboard.press('Enter')
        assert.equal(await demo.getByRole('menu').isVisible(), true)
        await page.keyboard.press('Home')
        await page.keyboard.press('Enter')
        await demo.getByText('Copy created.', { exact: true }).waitFor()
        assert.equal(await trigger.evaluate(node => node === document.activeElement), true)
        await demo.getByRole('button', { name: 'Reset preview', exact: true }).click()
        await demo.getByText('Copy created.', { exact: true }).waitFor({ state: 'hidden' })
        assert.deepEqual(errors, [])
      })
    } finally {
      await page.close()
    }
  })
})

test('Alert keeps static information quiet and updates mounted live feedback without focus loss', async () => {
  await withSite(async (baseURL, browser) => {
    const page = await browser.newPage({ viewport: { width: 320, height: 800 } })
    const errors = track(page)
    try {
      await capture(page, 'alert-feedback', async () => {
        await page.goto(`${baseURL}/docs/alert/`)
        const demo = page.getByRole('region', { name: 'Draft feedback', exact: true })
        const notice = demo.getByRole('heading', { name: 'Unsaved draft', exact: true })
        const status = demo.getByRole('status', { name: 'Save result', exact: true })
        const urgent = demo.getByRole('alert', { name: 'Publish result', exact: true })
        const save = demo.getByRole('button', { name: 'Save draft', exact: true })
        const publish = demo.getByRole('button', { name: 'Publish offline', exact: true })

        await save.and(page.locator(':enabled')).waitFor()
        assert.equal(await page.locator('.demo-stage').count(), 1)
        assert.equal(await notice.locator('..').getAttribute('role'), null)
        assert.equal(await status.innerText(), '')
        assert.equal(await urgent.innerText(), '')
        const originalStatus = await status.elementHandle()
        const originalUrgent = await urgent.elementHandle()
        assert.ok(originalStatus && originalUrgent)

        await save.press('Enter')
        await status.getByRole('heading', { name: 'Draft saved', exact: true }).waitFor()
        assert.equal(await originalStatus.evaluate(node => node.isConnected), true)
        assert.equal(await save.evaluate(node => node === document.activeElement), true)

        await publish.press('Enter')
        await urgent.getByRole('heading', { name: 'Publishing failed', exact: true }).waitFor()
        assert.equal(await originalUrgent.evaluate(node => node.isConnected), true)
        assert.equal(await publish.evaluate(node => node === document.activeElement), true)
        assert.equal(await status.innerText(), '')

        await demo.getByRole('button', { name: 'Reset preview', exact: true }).click()
        await notice.waitFor()
        assert.equal(await status.innerText(), '')
        assert.equal(await urgent.innerText(), '')
        await demo.getByText('View source', { exact: true }).click()
        await demo
          .getByRole('button', { name: 'Copy alert/AlertExample.tsx', exact: true })
          .waitFor()
        assert.deepEqual(errors, [])
      })
    } finally {
      await page.close()
    }
  })
})

test('Toast queues repeated feedback, preserves focus, and exposes a reachable undo action', async () => {
  await withSite(async (baseURL, browser) => {
    const page = await browser.newPage({ viewport: { width: 320, height: 800 } })
    const errors = track(page)
    try {
      await capture(page, 'toast-queue', async () => {
        await page.goto(`${baseURL}/docs/toast/`)
        const demo = page.getByRole('region', { name: 'Save and archive a draft', exact: true })
        const save = demo.getByRole('button', { name: 'Save draft', exact: true })
        const archive = demo.getByRole('button', { name: 'Archive draft', exact: true })
        const viewport = demo.getByRole('region', { name: 'Draft notifications', exact: true })
        const saved = viewport.getByRole('heading', { name: 'Draft saved', exact: true })
        const archived = viewport.getByRole('heading', { name: 'Draft archived', exact: true })
        const dismiss = viewport.getByRole('button', { name: 'Dismiss', exact: true })
        const undo = viewport.getByRole('button', { name: 'Undo archive', exact: true })

        await save.and(page.locator(':enabled')).waitFor()
        assert.equal(await page.locator('.demo-stage').count(), 1)
        await save.press('Enter')
        await saved.waitFor()
        await save.press('Enter')
        await archive.press('Enter')
        assert.equal(await archive.evaluate(node => node === document.activeElement), true)
        await viewport.locator('[data-queued][inert]').nth(1).waitFor({ state: 'attached' })
        assert.equal(await dismiss.count(), 1)
        assert.equal(await undo.count(), 0)

        await dismiss.click()
        await saved.waitFor()
        await dismiss.click()
        await archived.waitFor()
        await archive.focus()
        await page.keyboard.press('F8')
        await page.keyboard.press('Tab')
        assert.equal(await undo.evaluate(node => node === document.activeElement), true)
        await page.keyboard.press('Enter')
        await demo.getByText('Draft is active.', { exact: true }).waitFor()
        await archived.waitFor({ state: 'hidden' })
        assert.equal(await archive.evaluate(node => node === document.activeElement), true)

        await archive.press('Enter')
        await archived.waitFor()
        await demo.getByRole('button', { name: 'Reset preview', exact: true }).click()
        await demo.getByText('Draft is active.', { exact: true }).waitFor()
        await archived.waitFor({ state: 'hidden' })
        await demo.getByText('View source', { exact: true }).click()
        await demo
          .getByRole('button', { name: 'Copy toast/ToastExample.tsx', exact: true })
          .waitFor()
        assert.deepEqual(errors, [])
      })
    } finally {
      await page.close()
    }
  })
})

test('Progress goes from preparing to complete and restarts without moving focus', async () => {
  await withSite(async (baseURL, browser) => {
    const page = await browser.newPage()
    const errors = track(page)
    try {
      await capture(page, 'progress-values', async () => {
        await page.goto(`${baseURL}/docs/progress/`)
        const demo = page.getByRole('region', { name: 'Export progress', exact: true })
        const bar = demo.getByRole('progressbar', { name: 'Export progress', exact: true })
        const status = demo.getByRole('status', { name: 'Export result', exact: true })
        const region = demo.getByRole('region', { name: 'Export package', exact: true })
        assert.equal(await page.locator('.demo-stage').count(), 1)
        assert.equal(await bar.getAttribute('value'), null)
        assert.equal(await bar.evaluate(node => (node as HTMLProgressElement).position), -1)
        assert.equal(await region.getAttribute('aria-busy'), 'true')

        const advance = demo.getByRole('button', { name: 'Advance export', exact: true })
        await advance.and(page.locator(':enabled')).waitFor()
        await advance.focus()
        await advance.press('Enter')
        await demo.locator('progress[value="25"]').waitFor()
        assert.equal(await bar.getAttribute('value'), '25')
        assert.equal(await status.innerText(), '')
        await advance.click()
        await advance.click()
        await advance.click()
        await status.getByText('Export complete.', { exact: true }).waitFor()
        assert.equal(await bar.getAttribute('value'), '100')
        assert.equal(await region.getAttribute('aria-busy'), 'false')

        const restart = demo.getByRole('button', { name: 'Restart export', exact: true })
        assert.equal(await restart.evaluate(node => node === document.activeElement), true)
        await restart.press('Enter')
        assert.equal(await bar.getAttribute('value'), null)
        assert.equal(await status.innerText(), '')
        assert.deepEqual(errors, [])
      })
    } finally {
      await page.close()
    }
  })
})

test('Spinner docs show one decorative loading example that follows reduced motion', async () => {
  await withSite(async (baseURL, browser) => {
    const page = await browser.newPage({ reducedMotion: 'no-preference' })
    const errors = track(page)
    try {
      await capture(page, 'spinner-loading', async () => {
        await page.goto(`${baseURL}/docs/spinner/`)
        const demo = page.getByRole('region', { name: 'Account loading', exact: true })
        const stage = demo.locator('.demo-stage')
        const spinner = stage.locator('[data-slot~="spinner"]')
        await stage.getByText('Loading account…', { exact: true }).waitFor()
        await spinner.waitFor()
        assert.equal(await page.locator('.demo-stage').count(), 1)
        assert.equal(await spinner.getAttribute('aria-hidden'), 'true')
        assert.equal(await stage.getByRole('img').count(), 0)
        assert.equal(await spinner.evaluate(node => getComputedStyle(node).animationName), 'spin')
        await page.emulateMedia({ reducedMotion: 'reduce' })
        assert.equal(await spinner.evaluate(node => getComputedStyle(node).animationName), 'none')
        await demo.getByText('View source', { exact: true }).click()
        await demo
          .getByRole('button', { name: 'Copy spinner/SpinnerExample.tsx', exact: true })
          .waitFor()
        assert.deepEqual(errors, [])
      })
    } finally {
      await page.close()
    }
  })
})

test('Skeleton hides placeholder shapes and leaves meaningful loading status to the application', async () => {
  await withSite(async (baseURL, browser) => {
    const page = await browser.newPage()
    const errors = track(page)
    try {
      await capture(page, 'skeleton-loading', async () => {
        await page.goto(`${baseURL}/docs/skeleton/`)
        const demo = page.getByRole('region', { name: 'Account placeholders', exact: true })
        const details = demo.getByRole('region', { name: 'Account details', exact: true })
        const status = demo.getByRole('status', { name: 'Account loading status', exact: true })
        const shapes = details.locator('[data-slot~="skeleton"]')
        assert.equal(await shapes.count(), 2)
        assert.equal(await details.getAttribute('aria-busy'), 'true')
        assert.equal(await details.getByRole('status').count(), 0)
        const height = await details.evaluate(node => node.getBoundingClientRect().height)
        assert.deepEqual(
          await shapes.evaluateAll(nodes =>
            nodes.map(node => ({
              hidden: node.getAttribute('aria-hidden'),
              text: node.textContent
            }))
          ),
          Array.from({ length: 2 }, () => ({ hidden: 'true', text: '' }))
        )
        await status.getByText('Loading account…', { exact: true }).waitFor()
        const show = demo.getByRole('button', { name: 'Show account', exact: true })
        await show.click()
        await details.getByRole('heading', { name: 'Jordan Rivera', exact: true }).waitFor()
        await status.getByText('Account loaded.', { exact: true }).waitFor()
        assert.equal(await details.getAttribute('aria-busy'), 'false')
        assert.equal(await shapes.count(), 0)
        assert.equal(await details.evaluate(node => node.getBoundingClientRect().height), height)
        const reload = demo.getByRole('button', { name: 'Reload account', exact: true })
        assert.equal(await reload.evaluate(node => node === document.activeElement), true)
        await reload.click()
        await status.getByText('Loading account…', { exact: true }).waitFor()
        assert.equal(await shapes.count(), 2)
        assert.equal(await details.getAttribute('aria-busy'), 'true')
        assert.equal(await show.evaluate(node => node === document.activeElement), true)
        assert.deepEqual(errors, [])
      })
    } finally {
      await page.close()
    }
  })
})
