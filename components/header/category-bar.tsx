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
                      <div className="grid max-h-[calc(100dvh-12rem)] w-[100cqw] grid-cols-[240px_1fr] overflow-y-auto overscroll-contain">
                        <div className="flex flex-col items-start gap-4 border-r border-border/60 bg-muted/40 p-7">
                          <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                            <Cpu className="size-6" aria-hidden="true" />
                          </span>
                          <div>
                            <p className="mb-2 text-[10px] font-semibold tracking-[0.18em] text-muted-foreground uppercase">
                              Explore department
                            </p>
                            <h2 className="text-xl font-semibold tracking-tight">
                              {category.name}
                            </h2>
                            {category.description && (
                              <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                                {category.description}
                              </p>
                            )}
                          </div>
                          <NavigationMenuLink asChild>
                            <Link
                              href={categoryHref(category.slug)}
                              onClick={close}
                              className="mt-auto gap-2 px-0 font-semibold text-primary hover:bg-transparent"
                            >
                              View all {category.name}{" "}
                              <ArrowRight className="size-4 shrink-0" />
                            </Link>
                          </NavigationMenuLink>
                        </div>
                        <div className="p-6">
                          <div className="mb-4 flex items-center justify-between gap-3 border-b border-border/60 pb-4">
                            <p className="text-sm font-semibold">
                              Shop by category
                            </p>
                            <span className="text-xs text-muted-foreground">
                              {category.productCount} products
                            </span>
                          </div>
                          <ul className="grid grid-cols-2 gap-2 xl:grid-cols-3">
                            {category.children.map((child) => (
                              <li key={child.id}>
                                <NavigationMenuLink asChild>
                                  <Link
                                    href={categoryHref(child.slug)}
                                    onClick={close}
                                    className="group flex min-h-16 items-center justify-between gap-4 rounded-xl border border-transparent px-4 py-3 hover:border-primary/15 hover:bg-primary/5 focus:bg-primary/5"
                                  >
                                    <span className="min-w-0">
                                      <span className="block text-sm font-medium group-hover:text-primary">
                                        {child.name}
                                      </span>
                                      <span className="mt-1 block text-xs text-muted-foreground">
                                        {child.productCount} products
                                      </span>
                                    </span>
                                    <ArrowRight
                                      className="size-4 shrink-0 text-muted-foreground group-hover:text-primary"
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
                              className="mt-5 w-fit text-xs text-muted-foreground"
                            >
                              Browse the complete catalog{" "}
                              <ArrowRight className="size-3.5" />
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
