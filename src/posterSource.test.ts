import {describe, expect, it} from 'vitest'
import {posterSourceId} from './posterSource'

const base = {offset: 1, maxWidth: 800, format: 'webp', quality: 0.9} as const

describe('posterSourceId', () => {
  it('is stable for the same inputs', () => {
    expect(posterSourceId('abc-mp4', base)).toBe(posterSourceId('abc-mp4', {...base}))
  })

  it('changes with the video and with every pixel-affecting option', () => {
    const id = posterSourceId('abc-mp4', base)
    expect(posterSourceId('def-mp4', base)).not.toBe(id)
    expect(posterSourceId('abc-mp4', {...base, offset: 2})).not.toBe(id)
    expect(posterSourceId('abc-mp4', {...base, maxWidth: -1})).not.toBe(id)
    expect(posterSourceId('abc-mp4', {...base, format: 'jpeg'})).not.toBe(id)
    expect(posterSourceId('abc-mp4', {...base, quality: 0.5})).not.toBe(id)
  })
})
