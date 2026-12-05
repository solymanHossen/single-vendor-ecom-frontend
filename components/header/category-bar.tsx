"use client"

import Link from "next/link"
import { ArrowRight, Cpu } from "lucide-react"
import { categoryHref, PRODUCTS_PATH } from "@/lib/routes"
import type { NavigationCategory } from "@/lib/storefront-types"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"

interface CategoryBarProps {
  categories: NavigationCategory[]
  openMenu: string
  onMenuChange: (value: string) => void
}

// Keep every state on a dark surface: the shared menu primitive uses light
// focus/open backgrounds, which otherwise wash out this bar's pale labels.
const DEPARTMENT_CONTROL =
  "h-10 rounded-lg border border-transparent bg-transparent! px-3.5 text-[13px] font-semibold text-slate-100! transition-[background-color,border-color,color,box-shadow] duration-150 hover:border-cyan-200/25 hover:bg-[#21546a]! hover:text-cyan-100! focus:border-cyan-200/30 focus:bg-[#21546a]! focus:text-cyan-100! focus-visible:ring-2 focus-visible:ring-cyan-200/70 data-open:border-cyan-200/30 data-open:bg-[#21546a]! data-open:text-cyan-100! data-open:hover:bg-[#21546a]! data-open:focus:bg-[#21546a]! data-popup-open:bg-[#21546a]! data-popup-open:hover:bg-[#21546a]! motion-reduce:transition-none"

/** One shared viewport keeps even the last department's submenu on screen. */
export function CategoryBar({
  categories,
  openMenu,
  onMenuChange,
}: CategoryBarProps) {
  if (categories.length === 0) return null

  const close = () => onMenuChange("")
  return (
    <div className="hidden border-y border-cyan-200/15 bg-[linear-gradient(110deg,#0c2035_0%,#12374b_60%,#165469_100%)] text-slate-100 shadow-[0_3px_12px_-6px_rgb(8_32_50/0.4)] lg:block">
      <div className="page-container">
        <NavigationMenu
          aria-label="Shop by department"
          value={openMenu.startsWith("department-") ? openMenu : ""}
          onValueChange={onMenuChange}
          delayDuration={120}
          skipDelayDuration={250}
          className="static! max-w-none justify-start"
        >
          <NavigationMenuList className="flex-wrap justify-start gap-x-1.5 gap-y-1 py-1.5">
            {categories.map((category) => (
              <NavigationMenuItem
                key={category.id}
                value={`department-${category.id}`}
              >
                {category.children.length > 0 ? (
                  <>
                    <NavigationMenuTrigger className={DEPARTMENT_CONTROL}>
                      {category.name}
                    </NavigationMenuTrigger>
                    <NavigationMenuContent className="p-0!">
                      <div className="grid max-h-[calc(100dvh-12rem)] w-[100cqw] grid-cols-[270px_1fr] overflow-y-auto overscroll-contain bg-card text-card-foreground xl:grid-cols-[300px_1fr]">
                        <div className="flex flex-col items-start gap-6 bg-[linear-gradient(145deg,#102b43_0%,#155269_100%)] p-7 text-slate-100 xl:p-8">
                          <span className="flex size-14 items-center justify-center rounded-2xl border border-cyan-100/20 bg-white/10 text-cyan-100">
                            <Cpu className="size-7" aria-hidden="true" />
                          </span>
                          <div>
                            <p className="mb-3 text-[11px] font-semibold tracking-[0.16em] text-cyan-100/80 uppercase">
                              Explore department
                            </p>
                            <h2 className="text-[28px] leading-tight font-semibold tracking-tight text-white xl:text-3xl">
                              {category.name}
                            </h2>
                            {category.description && (
                              <p className="mt-4 line-clamp-4 text-[15px] leading-relaxed text-slate-200">
                                {category.description}
                              </p>
                            )}
                          </div>
                          <NavigationMenuLink asChild>
                            <Link
                              href={categoryHref(category.slug)}
                              onClick={close}
                              className="mt-auto w-full justify-between gap-3 rounded-xl bg-white! px-4 py-3.5 text-[15px] font-semibold text-slate-900! shadow-sm hover:bg-cyan-100! focus:bg-cyan-100!"
                            >
                              View all {category.name}{" "}
                              <ArrowRight className="size-4 shrink-0" />
                            </Link>
                          </NavigationMenuLink>
                        </div>
                        <div className="bg-linear-to-br from-primary/5 via-card to-card p-7 xl:p-8">
                          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-primary/10 pb-5">
                            <p className="text-xl font-semibold tracking-tight text-foreground">
                              Shop by category
                            </p>
                            <span className="rounded-full border border-primary/10 bg-primary/5 px-3 py-1.5 text-sm font-medium text-muted-foreground">
                              {category.productCount} products
                            </span>
                          </div>
                          <ul className="grid grid-cols-2 gap-3 xl:grid-cols-3 xl:gap-4">
                            {category.children.map((child) => (
                              <li key={child.id}>
                                <NavigationMenuLink asChild>
                                  <Link
                                    href={categoryHref(child.slug)}
                                    onClick={close}
                                    className="group flex h-full min-h-24 items-center justify-between gap-4 rounded-2xl border border-border/70 bg-card px-5 py-4 text-foreground shadow-xs transition-[border-color,background-color,box-shadow] duration-150 hover:border-primary/35 hover:bg-primary/5 hover:shadow-sm focus:border-primary/40 focus:bg-primary/5 motion-reduce:transition-none"
                                  >
                                    <span className="min-w-0">
                                      <span className="block text-lg leading-snug font-semibold text-foreground group-hover:text-primary group-focus-visible:text-primary">
                                        {child.name}
                                      </span>
                                      <span className="mt-1.5 block text-sm text-muted-foreground">
                                        {child.productCount} products
                                      </span>
                                    </span>
                                    <ArrowRight
                                      className="size-8 shrink-0 rounded-full bg-primary/6 p-2 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground group-focus-visible:bg-primary group-focus-visible:text-primary-foreground"
                                      aria-hidden="true"
                                    />
                                  </Link>
                                </NavigationMenuLink>
                              </li>
                            ))}
                          </ul>
                          <NavigationMenuLink asChild>
                            <Link
                              href={PRODUCTS_PATH}
                              onClick={close}
                              className="mt-6 w-fit gap-2 rounded-lg px-1 py-2 text-[15px] font-medium text-primary hover:bg-transparent focus:bg-transparent"
                            >
                              Browse the complete catalog{" "}
                              <ArrowRight className="size-4" />
                            </Link>
                          </NavigationMenuLink>
                        </div>
                      </div>
                    </NavigationMenuContent>
                  </>
                ) : (
                  <NavigationMenuLink asChild>
                    <Link
                      href={categoryHref(category.slug)}
                      onClick={close}
                      className={DEPARTMENT_CONTROL}
                    >
                      {category.name}
                    </Link>
                  </NavigationMenuLink>
                )}
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>
      </div>
    </div>
  )
}
