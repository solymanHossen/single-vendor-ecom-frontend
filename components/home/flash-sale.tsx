import Link from "next/link"
import { ArrowRight, Zap } from "lucide-react"
import { Countdown } from "@/components/campaigns/countdown"
import { ProductCard } from "@/components/catalog/product-card"
import { ProductRail } from "@/components/catalog/product-rail"
import type { FeaturedCampaign } from "@/lib/backend-campaigns"
import { collectionHref } from "@/lib/routes"
import type { CatalogProductCard } from "@/lib/storefront-types"

interface FlashSaleProps {
  featured: FeaturedCampaign | null
  offers: CatalogProductCard[]
  serverNow: number
}

/** A real campaign supplies the deadline; regular offers never get a fake timer. */
export function FlashSale({ featured, offers, serverNow }: FlashSaleProps) {
  const liveCampaign =
    featured?.campaign.status === "LIVE" &&
    new Date(featured.campaign.startsAt).getTime() <= serverNow &&
    new Date(featured.campaign.endsAt).getTime() > serverNow &&
    featured.products.length > 0
      ? featured
      : null
  const products = liveCampaign?.products ?? offers
  if (products.length === 0) return null

  const href = liveCampaign
    ? `/campaigns/${liveCampaign.campaign.slug}`
    : collectionHref("on-sale")

  return (
    <section
      id="flash-sale"
      aria-label="Flash Sale"
      className="scroll-mt-48 rounded-3xl border border-primary/15 bg-linear-to-br from-primary/6 via-card to-card p-4 sm:p-7"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-primary uppercase">
          <span className="flex size-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Zap className="size-4 fill-current" aria-hidden="true" />
          </span>
          Special offers
        </span>
        {liveCampaign && (
          <span className="rounded-full border border-primary/15 bg-primary/8 px-3 py-1 text-xs font-semibold text-primary">
            {liveCampaign.campaign.label}
          </span>
        )}
      </div>
      <ProductRail
        title="Flash Sale"
        description={
          liveCampaign
            ? (liveCampaign.campaign.tagline ?? liveCampaign.campaign.name)
            : "Great finds. Better prices. Explore the latest savings."
        }
        action={
          <div className="flex flex-wrap items-center gap-4">
            {liveCampaign && (
              <div className="flex items-center gap-2 text-foreground">
                <span className="text-xs text-muted-foreground">Ends in</span>
                <Countdown
                  target={liveCampaign.campaign.endsAt}
                  serverNow={serverNow}
                  size="sm"
                  className="[&>span]:bg-primary/10"
                />
              </div>
            )}
            <Link
              href={href}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-semibold whitespace-nowrap text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              View all offers{" "}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        }
      >
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </ProductRail>
    </section>
  )
}
