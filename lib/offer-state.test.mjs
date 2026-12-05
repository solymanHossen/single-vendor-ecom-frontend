import assert from "node:assert/strict"
import { test } from "node:test"
import { offerSchedule, offerStatus } from "./offer-state.ts"

const now = Date.parse("2026-12-05T10:00:00Z")
const campaign = (overrides = {}) => ({
  id: 1,
  name: "PC Sale",
  slug: "pc-sale",
  tagline: null,
  description: null,
  discountType: "PERCENTAGE",
  discountValue: "20",
  maxDiscountAmount: null,
  label: "20% off",
  startsAt: "2026-12-05T10:00:00Z",
  endsAt: "2026-12-05T11:00:00Z",
  status: "LIVE",
  bannerUrl: null,
  accentColor: null,
  ...overrides,
})

test("published campaign starts at the boundary and ends exactly on time", () => {
  const offer = campaign({ status: "SCHEDULED" })
  assert.equal(offerStatus(offer, now - 1), "SCHEDULED")
  assert.equal(offerStatus(offer, now), "LIVE")
  assert.equal(offerStatus(offer, Date.parse(offer.endsAt)), null)
})
test("drafts and invalid date windows never show", () => {
  assert.equal(offerStatus(campaign({ status: "DRAFT" }), now), null)
  assert.equal(offerStatus(campaign({ endsAt: "invalid" }), now), null)
  assert.equal(
    offerStatus(campaign({ endsAt: campaign().startsAt }), now),
    null
  )
})
test("offers are grouped by clock, sorted by urgency, and expired/draft campaigns excluded", () => {
  const soon = campaign({ id: 2, endsAt: "2026-12-05T10:30:00Z" })
  const upcoming = campaign({
    id: 3,
    status: "SCHEDULED",
    startsAt: "2026-12-06T10:00:00Z",
    endsAt: "2026-12-07T10:00:00Z",
  })
  const result = offerSchedule(
    [
      campaign(),
      upcoming,
      campaign({ id: 4, status: "DRAFT" }),
      campaign({ endsAt: "2026-12-05T09:00:00Z" }),
      soon,
    ],
    now
  )
  assert.deepEqual(
    result.live.map((c) => c.id),
    [2, 1]
  )
  assert.deepEqual(
    result.upcoming.map((c) => c.id),
    [3]
  )
  assert.deepEqual(result.boundaries, [
    soon.endsAt,
    campaign().endsAt,
    upcoming.startsAt,
  ])
})
