import { patreonCampaign, patreonTiers } from '@/config/patreon'
import { PatreonTier } from './types'

export function findHighestPatreonTier(tierIds: string[]): PatreonTier {
  const tier: PatreonTier | undefined = tierIds
    // Unknown tier IDs (e.g. tiers created on Patreon after this config was written) are ignored.
    .flatMap((tierId) => patreonTiers[tierId] ?? [])
    .sort((a, b) => b.tierWeight - a.tierWeight)
    .at(0)

  if (!tier) {
    return patreonTiers[patreonCampaign.tierIds.none]
  }

  return tier
}
