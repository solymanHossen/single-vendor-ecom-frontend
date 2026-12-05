import type { PublicCampaign } from "./backend-campaigns"

/** Dates decide the display at boundaries; an unpublished campaign never leaks. */
export function offerStatus(
  campaign: PublicCampaign,
  now: number
): "LIVE" | "SCHEDULED" | null {
  const start = Date.parse(campaign.startsAt)
  const end = Date.parse(campaign.endsAt)
  if (
    campaign.status === "DRAFT" ||
    !Number.isFinite(start) ||
    !Number.isFinite(end) ||
    end <= start ||
    end <= now
  )
    return null
  return start > now ? "SCHEDULED" : "LIVE"
}

export function offerSchedule(campaigns: PublicCampaign[], now: number) {
  const live = campaigns
    .filter((campaign) => offerStatus(campaign, now) === "LIVE")
    .sort((a, b) => Date.parse(a.endsAt) - Date.parse(b.endsAt))
  const upcoming = campaigns
    .filter((campaign) => offerStatus(campaign, now) === "SCHEDULED")
    .sort((a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt))
  const boundaries = [
    ...live.map((c) => c.endsAt),
    ...upcoming.map((c) => c.startsAt),
  ]
  return { live, upcoming, boundaries }
}
