import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Tag } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/storefront/footer"
import { Breadcrumbs } from "@/components/catalog/breadcrumbs"
import { ProductCard } from "@/components/catalog/product-card"
import { CampaignHero } from "@/components/campaigns/campaign-hero"
import { OffersRefresh } from "@/components/campaigns/offers-refresh"
import { getPublicOffers } from "@/lib/backend-campaigns"
import { getCatalogPage } from "@/lib/backend-storefront"
import { offerSchedule } from "@/lib/offer-state"
import { collectionHref } from "@/lib/routes"

export const metadata: Metadata = {
  title: "Special Offers",
  description:
    "Live sales, upcoming campaigns and current savings at Talunida Tech.",
}

export default async function OffersPage() {
  const [campaigns, catalog] = await Promise.all([
    getPublicOffers(),
    getCatalogPage(
      { sort: "best-selling", collection: "on-sale", page: 1 },
      { limit: 12 }
    ).catch(() => null),
  ])
  // eslint-disable-next-line react-hooks/purity -- request time for campaign boundaries
  const now = Date.now()
  const { live, upcoming, boundaries } = offerSchedule(campaigns, now)
  const products = catalog?.items ?? []

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <OffersRefresh boundaries={boundaries} />
      <Header />
      <main className="page-container flex-1 space-y-12 pt-6 pb-20 lg:pt-8">
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "Special Offers" }]}
        />
        <div className="max-w-2xl space-y-3">
          <p className="flex items-center gap-2 text-sm font-semibold text-primary">
            <Tag className="size-4" aria-hidden="true" /> More value for your
            next upgrade
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Special Offers
          </h1>
          <p className="text-base leading-relaxed text-muted-foreground">
            Explore live campaigns, see what is coming next, and shop current
            savings.
          </p>
        </div>
        {[
          { title: "Live campaigns", items: live },
          { title: "Coming soon", items: upcoming },
        ].map(
          ({ title, items }) =>
            items.length > 0 && (
              <section key={title} aria-label={title} className="space-y-5">
                <h2 className="text-2xl font-semibold tracking-tight">
                  {title}
                </h2>
                <div className="grid gap-5 xl:grid-cols-2">
                  {items.map((campaign) => (
                    <Link
                      key={campaign.id}
                      href={`/campaigns/${campaign.slug}`}
                      className="group block rounded-3xl outline-none focus-visible:ring-4 focus-visible:ring-primary/40"
                    >
                      <CampaignHero
                        campaign={campaign}
                        productCount={0}
                        serverNow={now}
                        compact
                        refreshOnEnd={false}
                      />
                      <span className="mt-3 inline-flex items-center gap-2 px-1 text-sm font-semibold text-primary group-hover:underline">
                        {campaign.startsAt &&
                        Date.parse(campaign.startsAt) > now
                          ? "Preview campaign"
                          : "Shop campaign"}{" "}
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
            )
        )}
        <section aria-labelledby="current-offers-title" className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <h2
                id="current-offers-title"
                className="text-2xl font-semibold tracking-tight"
              >
                Current savings
              </h2>
              <p className="text-sm text-muted-foreground">
                The best available prices, with discounts already applied.
              </p>
            </div>
            <Link
              href={collectionHref("on-sale")}
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              Browse all discounted products <ArrowRight className="size-4" />
            </Link>
          </div>
          {products.length > 0 ? (
            <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
              {products.map((product, index) => (
                <li key={product.id}>
                  <ProductCard product={product} priority={index < 4} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="rounded-3xl bg-muted/50 px-6 py-12 text-center">
              <p className="font-semibold">New offers are on the way</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Explore the catalog while we prepare the next offers.
              </p>
              <Link
                href="/products"
                className="mt-5 inline-flex rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
              >
                Browse products
              </Link>
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  )
}
