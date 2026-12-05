import Link from "next/link"
import { ArrowRight, Zap } from "lucide-react"
import { CampaignHero } from "@/components/campaigns/campaign-hero"
import { ProductCard } from "@/components/catalog/product-card"
import { ProductRail } from "@/components/catalog/product-rail"
import type { FeaturedCampaign } from "@/lib/backend-campaigns"
import { OFFERS_PATH } from "@/lib/routes"
import { offerStatus } from "@/lib/offer-state"
import type { CatalogProductCard } from "@/lib/storefront-types"

interface FlashSaleProps {
  featured: FeaturedCampaign | null
  offers: CatalogProductCard[]
  serverNow: number
}

/** A real campaign supplies the deadline; regular offers never get a fake timer. */
export function FlashSale({ featured, offers, serverNow }: FlashSaleProps) {
  const liveCampaign =
    featured &&
    offerStatus(featured.campaign, serverNow) === "LIVE" &&
    featured.products.length > 0
      ? featured
      : null
  const products = liveCampaign?.products ?? offers
  if (products.length === 0) return null

  const href = liveCampaign
    ? `/campaigns/${liveCampaign.campaign.slug}`
    : OFFERS_PATH

  return (
    <section
      id="flash-sale"
      aria-label={liveCampaign ? "Flash Sale" : "Special offers"}
      className="scroll-mt-48 rounded-3xl border border-red-500/25 bg-linear-to-br from-red-500/10 via-card to-orange-500/5 p-4 sm:p-7"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-red-700 uppercase dark:text-red-400">
          <span className="flex size-8 items-center justify-center rounded-full bg-red-600 text-white">
            <Zap className="size-4 fill-current" aria-hidden="true" />
          </span>
          {liveCampaign ? "Flash Sale · Live now" : "Special offers"}
        </span>
      </div>
      {liveCampaign && (
        <Link
          href={href}
          className="mb-6 block rounded-3xl outline-none focus-visible:ring-4 focus-visible:ring-primary/40"
        >
          <CampaignHero
            campaign={liveCampaign.campaign}
            productCount={liveCampaign.productCount}
            serverNow={serverNow}
            compact
            refreshOnEnd={false}
          />
        </Link>
      )}
      <ProductRail
        titleClassName="text-red-700 dark:text-red-400"
        title={liveCampaign ? "Featured in this sale" : "Special Offers"}
        description={
          liveCampaign
            ? `${liveCampaign.productCount} products in ${liveCampaign.campaign.name}. Best available prices applied.`
            : "Great finds. Better prices. Explore the latest savings."
        }
        action={
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href={href}
              className="inline-flex items-center gap-2 rounded-full bg-red-600 px-4 py-2.5 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {liveCampaign ? "Shop the sale" : "View all offers"}{" "}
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
