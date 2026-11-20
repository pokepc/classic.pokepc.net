import { describe, expect, it } from 'bun:test'

import { patreonCampaign } from '@/config/patreon'
import { findHighestPatreonTier } from './findHighestPatreonTier'

const { none, free, basic, advanced } = patreonCampaign.tierIds

describe('findHighestPatreonTier', () => {
  it('picks the highest-weighted tier', () => {
    expect(findHighestPatreonTier([free, advanced, basic]).tierId).toBe(advanced)
    expect(findHighestPatreonTier([basic, free]).tierId).toBe(basic)
  })

  it('ignores unknown tier IDs', () => {
    expect(findHighestPatreonTier(['unknown', basic]).tierId).toBe(basic)
  })

  it('falls back to the no-tier perks', () => {
    expect(findHighestPatreonTier([]).tierId).toBe(none)
    expect(findHighestPatreonTier(['unknown']).tierId).toBe(none)
  })
})
