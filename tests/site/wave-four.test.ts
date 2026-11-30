import assert from 'node:assert/strict'
import test from 'node:test'
import type { Page } from 'playwright'
import { track, withSite } from './site.ts'

async function demo(page: Page, baseURL: string, route: string, title: string) {
  await page.goto(baseURL + '/docs/' + route + '/')
  const region = page.getByRole('region', { name: title, exact: true })
  await region.locator('.demo-reset:enabled').waitFor()
  return region
}

test('Wave 4 demos adjust a range and submit a civil date', async () => {
  await withSite(async (baseURL, browser) => {
    const page = await browser.newPage()
    const errors = track(page)
    try {
      const range = await demo(page, baseURL, 'range-slider', 'Filter by nightly rate')
      const lower = range.getByRole('slider', { name: 'Minimum nightly rate' })
      const upper = range.getByRole('slider', { name: 'Maximum nightly rate' })
      await lower.press('ArrowRight')
      await range.getByText('$65–$180', { exact: true }).waitFor()
      await upper.press('ArrowLeft')
      await range.getByText('$65–$175', { exact: true }).waitFor()
      await range.getByRole('button', { name: 'Reset preview', exact: true }).click()
      assert.equal(await lower.inputValue(), '60')
      assert.equal(await upper.inputValue(), '180')

      const date = await demo(page, baseURL, 'date-field', 'Enter an invoice date')
      const day = date.locator('[data-segment=day]')
      assert.equal(await date.locator('[data-slot~="date-field"]').textContent(), '')
      assert.deepEqual(
        await date
          .locator('[data-segment]')
          .evaluateAll(segments => segments.map(segment => segment.getAttribute('data-segment'))),
        ['year', 'month', 'day']
      )
      assert.equal(await day.inputValue(), '31')
      const year = date.locator('[data-segment=year]')
      await year.focus()
      await page.keyboard.press('ArrowRight')
      await page.keyboard.press('ArrowLeft')
      assert.equal(await year.evaluate(input => (input as HTMLInputElement).selectionStart), 3)
      await page.keyboard.press('ArrowRight')
      await page.keyboard.press('ArrowRight')
      await page.keyboard.press('ArrowUp')
      assert.equal(await day.inputValue(), '29')
      await date.getByRole('button', { name: 'Mentés' }).click()
      await date.getByText('2028-02-29', { exact: true }).waitFor()
      assert.deepEqual(errors, [])
    } finally {
      await page.close()
    }
  })
})

test('InlineEdit keeps an invalid draft and restores focus on cancel or save', async () => {
  await withSite(async (baseURL, browser) => {
    const page = await browser.newPage({ viewport: { width: 360, height: 850 } })
    const errors = track(page)
    try {
      const rename = await demo(page, baseURL, 'inline-edit', 'Rename a project')
      assert.equal(await rename.locator('.demo-stage').count(), 1)
      const trigger = rename.getByRole('button', { name: 'Rename project', exact: true })
      await trigger.click()
      const input = rename.getByRole('textbox', { name: 'Project name' })
      await input.fill(' ')
      await input.press('Enter')
      await rename.getByText('Enter a project name.', { exact: true }).waitFor()
      assert.equal(await input.inputValue(), ' ')
      assert.equal(await input.getAttribute('aria-invalid'), 'true')
      await input.press('Escape')
      await rename.getByText('Spring launch', { exact: true }).waitFor()
      assert.equal(await trigger.evaluate(button => button === document.activeElement), true)
      await trigger.click()
      await input.fill('Release briefing')
      await input.press('Enter')
      await rename.getByText('Release briefing', { exact: true }).waitFor()
      assert.equal(await trigger.evaluate(button => button === document.activeElement), true)
      await rename.getByText('View source', { exact: true }).click()
      await rename.getByText('wave-four/RenameProject.tsx', { exact: true }).waitFor()
      assert.deepEqual(errors, [])
    } finally {
      await page.close()
    }
  })
})

test('Selection controls recipe submits template and repeated reviewer keys', async () => {
  await withSite(async (baseURL, browser) => {
    const page = await browser.newPage()
    const errors = track(page)
    try {
      const templates = await demo(
        page,
        baseURL,
        'recipes/selection-controls',
        'Choose a project template'
      )
      const list = templates.getByRole('listbox', { name: 'Project template' })
      const submit = templates.getByRole('button', { name: 'Use template' })
      await submit.click()
      await list.and(page.locator('[aria-invalid="true"]')).waitFor()
      assert.equal(await list.evaluate(element => element === document.activeElement), true)
      await list.press('End')
      await list.press('Enter')
      await submit.click()
      await templates.getByText('Selected: Product launch.', { exact: true }).waitFor()
      assert.equal(
        await list.evaluate(element => new FormData(element.closest('form')!).get('template')),
        'launch'
      )
      await templates.locator('.demo-reset').click()
      await templates.getByText('Selected: Product launch.', { exact: true }).waitFor({
        state: 'hidden'
      })
      assert.equal(await list.getByRole('option', { selected: true }).count(), 0)

      const team = page.getByRole('region', { name: 'Choose a review team', exact: true })
      const reviewer = team.getByRole('combobox', { name: 'Review team' })
      await reviewer.fill('Sam')
      await team.getByRole('option', { name: 'Sam Novak', exact: true }).waitFor()
      await reviewer.press('ArrowDown')
      await reviewer.press('Enter')
      await team.getByRole('button', { name: 'Save review team' }).click()
      await team.getByText('reviewers=ana&reviewers=sam', { exact: true }).waitFor()
      await team.getByRole('button', { name: 'Reset team' }).click()
      await team.getByRole('button', { name: 'Save review team' }).click()
      await team.getByText('reviewers=ana', { exact: true }).waitFor()
      assert.deepEqual(errors, [])
    } finally {
      await page.close()
    }
  })
})
