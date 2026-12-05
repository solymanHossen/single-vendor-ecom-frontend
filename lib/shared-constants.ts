import type { StoreSettings } from "./backend-settings"
import type { Cart } from "./backend-commerce"
import type { ReviewSort } from "./backend-reviews"

// Shared values may be imported by browser components without server APIs.
export const DEFAULT_STORE_SETTINGS: StoreSettings = {
  allowRegistration: true,
  enableGoogleLogin: true,
  storeName: "Talunida Tech",
  tagline: "Electronics, PC components & gaming",
  logoUrl: null,
  faviconUrl: null,
  supportEmail: null,
  supportPhone: null,
  whatsappNumber: null,
  storeAddress: null,
  businessHours: null,
  facebookUrl: null,
  instagramUrl: null,
  youtubeUrl: null,
  tiktokUrl: null,
  shippingFeeInsideDhaka: 60,
  shippingFeeOutsideDhaka: 120,
  freeShippingThreshold: 10_000,
  lowStockThreshold: 5,
  announcementEnabled: true,
  announcementMessage: "100% authentic products · Cash on delivery nationwide · 7-day easy returns",
  announcementPromotion: true,
  metaTitle: null,
  metaDescription: null,
}

export const EMPTY_CART: Cart = { items: [], totalItems: 0, totalPrice: "0", hasIssues: false }

export const MAX_CART_LINE_QUANTITY = 100

export const MAX_REVIEW_PHOTOS = 5

export const REVIEW_SORTS: ReadonlyArray<{ value: ReviewSort; label: string }> = [
  { value: "recent", label: "Most recent" },
  { value: "helpful", label: "Most helpful" },
  { value: "highest", label: "Highest rating" },
  { value: "lowest", label: "Lowest rating" },
]

export const MAX_ATTACHMENTS = 4

export const ADMIN_PAGE_SIZE = 20

export const MAX_STOCK = 100_000

export const ANALYTICS_RANGES = [7, 30, 90] as const
