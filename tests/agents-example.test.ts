import assert from 'node:assert/strict'
import test from 'node:test'
import { radiantA2uiExtensionRegistry, validateA2uiAccessibility } from '@cognitap/radiant/a2ui'
import { doughMessages } from '../examples/agents/dough.ts'
import { reviewPlanMessages } from '../examples/agents/reviewPlan.ts'

test('the recorded agent reply passes the accessibility check', () => {
  assert.deepEqual(validateA2uiAccessibility(reviewPlanMessages).errors, [])
})

test('the recorded dough passes the accessibility check of the extension catalog', () => {
  const { errors } = validateA2uiAccessibility(doughMessages, {
    registry: radiantA2uiExtensionRegistry
  })
  assert.deepEqual(errors, [])
})
