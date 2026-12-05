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

/** One shared viewport keeps even the last department's submenu on screen. */
export function CategoryBar({
  categories,
  openMenu,
  onMenuChange,
}: CategoryBarProps) {
  if (categories.length === 0) return null

  const close = () => onMenuChange("")
  return (
    <div className="hidden border-b border-border/70 bg-card shadow-sm lg:block">
      <div className="page-container">
        <NavigationMenu
          aria-label="Shop by department"
          value={openMenu.startsWith("department-") ? openMenu : ""}
          onValueChange={onMenuChange}
          delayDuration={120}
          skipDelayDuration={250}
          className="static! max-w-none justify-start"
        >
          <NavigationMenuList className="flex-wrap justify-start gap-x-1 gap-y-0 py-1">
            {categories.map((category) => (
              <NavigationMenuItem
                key={category.id}
                value={`department-${category.id}`}
              >
                {category.children.length > 0 ? (
                  <>
                    <NavigationMenuTrigger className="h-10 rounded-lg bg-transparent px-3 text-[13px] font-semibold text-foreground hover:bg-primary/8 hover:text-primary data-open:bg-primary/8 data-open:text-primary">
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
                      className="h-10 rounded-lg px-3 text-[13px] font-semibold hover:bg-primary/8 hover:text-primary"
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
