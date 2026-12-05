"use client"

import * as React from "react"
import Link from "next/link"
import { Heart } from "lucide-react"
import { cn } from "@/lib/utils"
import { Logo } from "@/components/brand/logo"
import { AnnouncementBar } from "./announcement-bar"
import { NavMenu } from "./nav-menu"
import { CategoryBar } from "./category-bar"
import { SearchCommand } from "./search-command"
import { CartTrigger } from "./cart-trigger"
import { useCart } from "@/components/cart/cart-provider"
import { UserMenu } from "./user-menu"
import { MobileNav } from "./mobile-nav"
import { Button } from "@/components/ui/button"
import type { StorefrontNavigation } from "@/lib/storefront-types"

export type HeaderTab = "home" | "shop" | "about"

export interface HeaderProps {
  activeTab?: HeaderTab
  onTabChange?: (tab: HeaderTab) => void
  onScrollToSection?: (id: string) => void
  searchQuery?: string
  onSearchChange?: (value: string) => void
  wishlistCount?: number
  onWishlistClick?: () => void
}

export interface HeaderShellProps extends HeaderProps {
  navigation: StorefrontNavigation
}

/**
 * Interactive half of the header (category navigation, menus, search palette).
 * Data is fetched by the server `Header` and handed in as `navigation`.
 */
export function HeaderShell({
  navigation,
  activeTab,
  onTabChange,
  onScrollToSection,
  searchQuery,
  onSearchChange,
  wishlistCount = 0,
  onWishlistClick,
}: HeaderShellProps) {
  const cartCount = useCart().cart.totalItems
  const [isSearchOpen, setIsSearchOpen] = React.useState(false)
  const [openMenu, setOpenMenu] = React.useState("")

  return (
    <header className="sticky top-0 z-40 w-full">
      <AnnouncementBar promotion={navigation.promotion} />
      <div className="w-full border-b border-border/60 bg-background">
        <div className="page-container flex h-20 items-center justify-between gap-3 lg:gap-6">
          {/* Left: Mobile Nav Drawer + Architectural Brand Logo */}
          <div className="flex items-center gap-2 sm:gap-3">
            <MobileNav
              navigation={navigation}
              onSearchOpen={() => setIsSearchOpen(true)}
              cartCount={cartCount}
              wishlistCount={wishlistCount}
            />

            <Link
              href="/"
              onClick={() => onTabChange?.("home")}
              aria-label="Home"
              className="flex items-center rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <Logo
                size="md"
                framed={false}
                className="[&_img]:max-w-28 sm:[&_img]:max-w-45"
              />
            </Link>
          </div>

          {/* Center: Desktop Navigation Menu */}
          <NavMenu
            navigation={navigation}
            openMenu={openMenu}
            onMenuChange={setOpenMenu}
            activeTab={activeTab}
            onTabChange={onTabChange}
            onScrollToSection={onScrollToSection}
          />

          {/* Right Action Group: Search, Wishlist, Cart Trigger & User Auth Menu */}
          <div className="flex items-center gap-1 sm:gap-1.5">
            {/* Interactive Search Command Palette */}
            <SearchCommand
              navigation={navigation}
              open={isSearchOpen}
              onOpenChange={setIsSearchOpen}
              searchQuery={searchQuery}
              onSearchChange={onSearchChange}
            />

            {/* Saved Wishlist Shortcut */}
            <Button
              variant="ghost"
              size="icon"
              onClick={onWishlistClick}
              className="relative hidden size-9 rounded-full transition-colors hover:bg-muted/80 sm:inline-flex"
              aria-label="Saved Wishlist"
              asChild={!onWishlistClick}
            >
              {onWishlistClick ? (
                <>
                  <Heart
                    className={cn(
                      "size-[18px]",
                      wishlistCount > 0 &&
                        "fill-destructive/30 text-destructive"
                    )}
                  />
                  {wishlistCount > 0 && (
                    <span className="absolute -top-1 -right-1 flex size-4 items-center justify-center rounded-full bg-destructive font-mono text-[10px] font-bold text-destructive-foreground shadow-2xs">
                      {wishlistCount}
                    </span>
                  )}
                </>
              ) : (
                <Link href="/wishlist">
                  <Heart
                    className={cn(
                      "size-[18px]",
                      wishlistCount > 0 &&
                        "fill-destructive/30 text-destructive"
                    )}
                  />
                  {wishlistCount > 0 && (
                    <span className="absolute -top-1 -right-1 flex size-4 items-center justify-center rounded-full bg-destructive font-mono text-[10px] font-bold text-destructive-foreground shadow-2xs">
                      {wishlistCount}
                    </span>
                  )}
                </Link>
              )}
            </Button>

            {/* Cart Flyout Sheet Trigger */}
            <CartTrigger />

            {/* User Profile / Auth Dropdown */}
            <UserMenu />
          </div>
        </div>
      </div>
      <CategoryBar
        categories={navigation.categories}
        openMenu={openMenu}
        onMenuChange={setOpenMenu}
      />
    </header>
  )
}
