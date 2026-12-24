import assert from 'node:assert/strict'
import test from 'node:test'
import { capture, track, withSite } from './site.ts'

test('AudioPlayer demo can seek on a static host', async () => {
  await withSite(async (baseURL, browser) => {
    const page = await browser.newPage()
    try {
      await page.goto(`${baseURL}/docs/audio-player/`)
      const demo = page.getByRole('region', { name: 'Play a clip', exact: true })
      const scrubber = demo.getByRole('slider', { name: 'Seek', exact: true })
      await scrubber.and(page.locator(':enabled')).waitFor()
      await scrubber.press('PageUp')
      await page.waitForFunction(
        () => {
          const audio = document.querySelector('audio[data-slot="audio-player-media"]')
          return (
            audio instanceof HTMLAudioElement &&
            audio.duration > 0 &&
            Math.abs(audio.currentTime - audio.duration / 10) < 0.05
          )
        },
        undefined,
        { timeout: 5_000 }
      )
    } finally {
      await page.close()
    }
  })
})

test('Timer demo shows the step of the elapsed time and starts counting', async () => {
  await withSite(async (baseURL, browser) => {
    const page = await browser.newPage(),
      errors = track(page)
    try {
      await page.goto(`${baseURL}/docs/timer/`)
      const demo = page.getByRole('region', { name: 'Follow a brew', exact: true })
      await demo.locator('.demo-reset:enabled').waitFor()
      const scrubber = demo.getByRole('slider', { name: 'Elapsed time', exact: true })
      await scrubber.press('End')
      await demo.locator('p').getByText('Let it drain.').waitFor()
      await demo.getByRole('button', { name: 'Start', exact: true }).click()
      await demo.locator('p').getByText('let the coffee bloom').waitFor()
      await demo.getByRole('button', { name: 'Pause', exact: true }).click()
      assert.ok(Number(await scrubber.inputValue()) > 0)
      assert.deepEqual(errors, [])
    } finally {
      await page.close()
    }
  })
})

test('Dough demo works out its amounts and resets', async () => {
  await withSite(async (baseURL, browser) => {
    const page = await browser.newPage(),
      errors = track(page)
    try {
      await page.goto(`${baseURL}/docs/agents/`)
      const demo = page.getByRole('region', { name: 'Work out a dough', exact: true })
      await demo.locator('.demo-reset:enabled').waitFor()
      await demo.getByText('640 g flour, 416 g water').waitFor()
      await demo.getByRole('slider', { name: 'Pizzas: 4', exact: true }).press('ArrowRight')
      await demo.getByText('800 g flour, 520 g water').waitFor()
      await demo.getByRole('button', { name: 'Back to 4', exact: true }).click()
      await demo.getByText('640 g flour, 416 g water').waitFor()
      assert.deepEqual(errors, [])
    } finally {
      await page.close()
    }
  })
})

test('Slider stops demo moves between dated years and marks the years passed', async () => {
  await withSite(async (baseURL, browser) => {
    const page = await browser.newPage(),
      errors = track(page)
    try {
      await page.goto(`${baseURL}/docs/slider/`)
      const demo = page.getByRole('region', { name: 'Choose a dated year', exact: true })
      await demo.locator('.demo-reset:enabled').waitFor()
      const year = demo.getByRole('slider', { name: 'Year', exact: true })
      const passed = demo.locator('.year-stops-ticks i[data-passed]')
      assert.equal(await year.inputValue(), '1867')
      await year.press('ArrowRight')
      assert.equal(await year.inputValue(), '1896')
      await year.press('Home')
      await year.press('PageUp')
      assert.equal(await year.inputValue(), '1844')
      assert.equal(await passed.count(), 3)
      await year.press('End')
      assert.equal(await year.inputValue(), '1904')
      assert.equal(await passed.count(), 12)
      assert.deepEqual(errors, [])
    } finally {
      await page.close()
    }
  })
})

test('SelectionIndicator demo settles its tile behind the pressed range', async () => {
  await withSite(async (baseURL, browser) => {
    const page = await browser.newPage(),
      errors = track(page)
    try {
      await page.goto(`${baseURL}/docs/selection-indicator/`)
      const demo = page.getByRole('region', { name: 'Chart range', exact: true })
      await demo.locator('.demo-reset:enabled').waitFor()
      const month = demo.getByRole('button', { name: 'Month', exact: true })
      await month.click()
      assert.equal(await month.getAttribute('aria-pressed'), 'true')
      await page.waitForFunction(
        () => {
          const tile = document.querySelector<HTMLElement>(
            '.chart-range [data-slot~="selection-indicator"]'
          )
          const pressed = document.querySelector('.chart-range [aria-pressed="true"]')
          if (!tile || tile.hidden || !pressed) return false
          const a = tile.getBoundingClientRect(),
            b = pressed.getBoundingClientRect()
          return (['left', 'top', 'width', 'height'] as const).every(
            side => Math.abs(a[side] - b[side]) < 1
          )
        },
        undefined,
        { timeout: 5_000 }
      )
      assert.deepEqual(errors, [])
    } finally {
      await page.close()
    }
  })
})

test('Centred tabs demo keeps the selected month in the middle of the list', async () => {
  await withSite(async (baseURL, browser) => {
    const page = await browser.newPage({ viewport: { width: 390, height: 900 } }),
      errors = track(page)
    try {
      await page.goto(`${baseURL}/docs/tabs/`)
      const demo = page.getByRole('region', { name: 'Report months', exact: true })
      await demo.locator('.demo-reset:enabled').waitFor()
      const list = demo.getByRole('tablist', { name: 'Month', exact: true })
      // How far the tab's centre sits from the centre of the list's scrollport.
      const offCentre = (name: string) =>
        list.evaluate((node, name) => {
          const tab = [...node.querySelectorAll('[role="tab"]')].find(
            item => item.textContent === name
          )!
          const style = getComputedStyle(node),
            box = node.getBoundingClientRect(),
            rect = tab.getBoundingClientRect()
          const start = box.left + node.clientLeft + (parseFloat(style.scrollPaddingLeft) || 0)
          const end =
            box.left +
            node.clientLeft +
            node.clientWidth -
            (parseFloat(style.scrollPaddingRight) || 0)
          return rect.left + rect.width / 2 - (start + end) / 2
        }, name)
      const centred = async (name: string) => {
        const started = Date.now()
        let offset = await offCentre(name)
        while (Math.abs(offset) >= 1 && Date.now() - started < 5_000) {
          await page.waitForTimeout(50)
          offset = await offCentre(name)
        }
        assert.ok(Math.abs(offset) < 1, `${name} sits ${offset}px from the centre`)
      }
      assert.ok(
        await list.evaluate(node => node.scrollWidth > node.clientWidth),
        'the months overflow the list'
      )
      await centred('June')
      const june = list.getByRole('tab', { name: 'June', exact: true })
      await june.focus()
      await june.press('ArrowRight')
      assert.equal(
        await list.getByRole('tab', { name: 'July', exact: true }).getAttribute('aria-selected'),
        'true'
      )
      await centred('July')
      await page.keyboard.press('End')
      await page.waitForFunction(
        node => node.scrollLeft >= node.scrollWidth - node.clientWidth - 1,
        await list.elementHandle(),
        { timeout: 5_000 }
      )
      assert.ok((await offCentre('December')) > 1, 'the last month stops short of the centre')
      assert.deepEqual(errors, [])
    } finally {
      await page.close()
    }
  })
})

test('Button demo keeps focus and blocks repeat activation while a native submit is pending', async () => {
  await withSite(async (baseURL, browser) => {
    const page = await browser.newPage({ viewport: { width: 320, height: 900 } }),
      errors = track(page)
    try {
      await capture(page, 'button-submit', async () => {
        await page.goto(`${baseURL}/docs/button/`)
        const demo = page.getByRole('region', { name: 'Save changes', exact: true }),
          button = demo.getByRole('button', { name: 'Save changes', exact: true })
        await page.waitForFunction(
          () => !document.querySelector<HTMLButtonElement>('.demo-heading button')?.disabled
        )
        assert.equal(await button.getAttribute('type'), 'submit')
        await demo.locator('form').evaluate(form => {
          form.addEventListener('submit', () => {
            form.dataset.submits = String(Number(form.dataset.submits ?? 0) + 1)
          })
        })
        await button.focus()
        await page.keyboard.press('Enter')
        await demo.getByText('Saving…', { exact: true }).waitFor()
        assert.equal(await button.getAttribute('aria-busy'), 'true')
        assert.equal(await button.evaluate(node => node === document.activeElement), true)
        await page.keyboard.press('Space')
        assert.equal(await demo.locator('form').getAttribute('data-submits'), '1')
        await demo.getByText('Saved.', { exact: true }).waitFor()
        assert.equal(await button.getAttribute('aria-busy'), null)
        await demo.getByRole('button', { name: 'Reset preview' }).click()
        assert.equal(await demo.getByText('Saved.', { exact: true }).count(), 0)
        assert.deepEqual(errors, [])
      })
    } finally {
      await page.close()
    }
  })
})

test('a blocked clipboard reports the failure and leaves the preview usable', async () => {
  await withSite(async (baseURL, browser) => {
    const page = await browser.newPage()
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'clipboard', {
        value: {
          writeText: async () => {
            throw new Error('Clipboard blocked')
          }
        }
      })
    })
    const errors = track(page)
    try {
      await capture(page, 'blocked-clipboard', async () => {
        await page.goto(`${baseURL}/docs/button/`)
        const demo = page.getByRole('region', { name: 'Save changes', exact: true })
        await demo.locator('summary').click()
        const label = await demo
          .locator('[data-slot~="code-block-viewport"][aria-label^="Source: "]')
          .first()
          .getAttribute('aria-label')
        const file = label?.slice('Source: '.length)
        await demo.getByRole('button', { name: `Copy ${file}`, exact: true }).click()
        await demo
          .getByText('Could not copy code. Select the code and copy it manually.', { exact: true })
          .waitFor()
        await demo.getByRole('button', { name: 'Save changes' }).click()
        await demo.getByText('Saved.', { exact: true }).waitFor()
        assert.deepEqual(errors, [])
      })
    } finally {
      await page.close()
    }
  })
})
