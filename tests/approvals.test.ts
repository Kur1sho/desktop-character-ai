import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { DEFAULT_SETTINGS } from '../src/shared/settings'

// The character asks before it acts, unless the user chooses otherwise.
describe('asking before acting', () => {
  it('is how the app starts', () => {
    expect(DEFAULT_SETTINGS.autoApprove).toBe(false)
    expect(DEFAULT_SETTINGS.alwaysAllow).toEqual([])
  })
  it('is only switched off if the user ticks the box on the setup screen', () => {
    const html = readFileSync(resolve(__dirname, '../src/renderer/welcome.html'), 'utf8')
    const box = html.match(/<input id="autoApprove"[^>]*>/)?.[0]
    expect(box).toBeDefined()
    expect(box).not.toMatch(/\bchecked\b/)
  })
})
