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
      className="relative isolate scroll-mt-48 overflow-hidden rounded-[28px] bg-linear-to-br from-primary/14 via-primary/5 to-primary/12 p-5 shadow-[0_16px_60px_-36px_rgb(15_45_65/0.25)] sm:p-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-16 -z-10 size-80 rounded-full bg-primary/18 blur-3xl"
      />
      <div className="mb-7 flex flex-wrap items-center justify-between gap-5 sm:mb-8">
        <div className="relative pl-4 before:absolute before:inset-y-1 before:left-0 before:w-1 before:rounded-full before:bg-primary">
          <h2
            id="electronics-categories-title"
            className="text-2xl leading-tight font-semibold tracking-tight text-primary sm:text-[28px]"
          >
            Electronics & PC essentials
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
            Your next upgrade starts here.
          </p>
        </div>
        {electronics && (
          <Link
            href={categoryHref(electronics.slug)}
            className="group/all inline-flex shrink-0 items-center gap-2.5 rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            All electronics{" "}
            <ArrowRight
              className="size-4 transition-transform group-hover/all:translate-x-0.5 motion-reduce:transition-none"
              aria-hidden="true"
            />
          </Link>
        )}
      </div>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-7">
        {shortcuts.map((category) => {
          const Icon =
            CATEGORY_ICONS.find(([pattern]) =>
              pattern.test(category.name)
            )?.[1] ?? Cpu
          return (
            <li key={category.id}>
              <Link
                href={categoryHref(category.slug)}
                className="group relative flex h-full min-h-40 flex-col items-center justify-center overflow-hidden rounded-2xl bg-card/90 px-3 py-5 text-center transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-1 hover:bg-primary/12 hover:shadow-[0_10px_28px_-16px_rgb(15_70_100/0.3)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transform-none motion-reduce:transition-none"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-3 right-3 text-primary/55 transition-colors group-hover:text-primary group-focus-visible:text-primary"
                >
                  <ArrowRight className="size-3.5 -rotate-45" />
                </span>
                <span className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-primary/12 text-primary shadow-[0_4px_16px_-6px_rgb(15_45_65/0.12)] transition-[background-color,color,box-shadow] duration-200 group-hover:bg-primary group-hover:text-primary-foreground group-hover:shadow-[0_6px_20px_-8px_rgb(15_70_100/0.4)] group-focus-visible:bg-primary group-focus-visible:text-primary-foreground motion-reduce:transition-none">
                  <Icon
                    className="size-7"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </span>
                <span className="text-[15px] leading-snug font-semibold text-foreground transition-colors group-hover:text-primary group-focus-visible:text-primary">
                  {category.name}
                </span>
                <span className="mt-1.5 text-xs text-muted-foreground">
                  {category.productCount}{" "}
                  {category.productCount === 1 ? "product" : "products"}
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
