import Link from "next/link"
import {
  ArrowRight,
  Camera,
  Cpu,
  Gamepad2,
  Headphones,
  Keyboard,
  Laptop,
  Monitor,
  Router,
  Smartphone,
  Tablet,
  Watch,
  type LucideIcon,
} from "lucide-react"
import { categoryHref } from "@/lib/routes"
import type { NavigationCategory } from "@/lib/storefront-types"

const CATEGORY_ICONS: Array<[RegExp, LucideIcon]> = [
  [/laptop|notebook/i, Laptop],
  [/desktop|monitor|display/i, Monitor],
  [/phone|mobile/i, Smartphone],
  [/tablet/i, Tablet],
  [/audio|headphone|speaker/i, Headphones],
  [/wearable|watch/i, Watch],
  [/camera/i, Camera],
  [/gaming|console|controller/i, Gamepad2],
  [/keyboard|accessor/i, Keyboard],
  [/network|router/i, Router],
]

export function ElectronicsCategories({
  categories,
}: {
  categories: NavigationCategory[]
}) {
  const electronics = categories.find((category) =>
    /^(electronics|computers?(&| and | )?.*|pc components?)$/i.test(
      category.name.trim()
    )
  )
  const departments = categories.filter((category) =>
    /gaming|components|accessories|networking/i.test(category.name)
  )
  const shortcuts = [...(electronics?.children ?? []), ...departments]
  if (shortcuts.length === 0) return null

  return (
    <section
      id="electronics-categories"
      aria-labelledby="electronics-categories-title"
      className="scroll-mt-48 rounded-2xl border border-primary/15 bg-linear-to-r from-primary/8 via-card to-cyan-500/6 p-4 sm:p-6"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2
            id="electronics-categories-title"
            className="text-lg font-semibold tracking-tight sm:text-xl"
          >
            Electronics & PC essentials
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Find your next upgrade. Shop by category.
          </p>
        </div>
        {electronics && (
          <Link
            href={categoryHref(electronics.slug)}
            className="inline-flex items-center gap-1.5 rounded-lg text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            All electronics <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        )}
      </div>
      <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7">
        {shortcuts.map((category) => {
          const Icon =
            CATEGORY_ICONS.find(([pattern]) =>
              pattern.test(category.name)
            )?.[1] ?? Cpu
          return (
            <li key={category.id}>
              <Link
                href={categoryHref(category.slug)}
                className="group flex h-full min-h-24 flex-col items-center justify-center gap-2.5 rounded-xl border border-border/70 bg-card px-3 py-4 text-center shadow-xs transition-[border-color,background-color,box-shadow] hover:border-primary/40 hover:bg-primary/5 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <span className="flex size-10 items-center justify-center rounded-xl bg-primary/8 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="text-[13px] leading-snug font-semibold text-foreground group-hover:text-primary">
                  {category.name}
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
