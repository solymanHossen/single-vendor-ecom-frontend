"use client"

import { useRef, useState } from "react"
import Link from "next/link"
import { ArrowUpRight, Loader2, ShoppingCart } from "lucide-react"
import { toast } from "sonner"
import { useCart } from "@/components/cart/cart-provider"
import { Button } from "@/components/ui/button"
import { productHref } from "@/lib/routes"
import type { CatalogProductCard } from "@/lib/storefront-types"

export function CardCartAction({ product }: { product: CatalogProductCard }) {
  const { add } = useCart()
  const [pending, setPending] = useState(false)
  const adding = useRef(false)
  const outOfStock = product.stockQuantity <= 0

  // Variant IDs are only available on the detail page. Let the buyer choose
  // their configuration rather than adding an arbitrary component variant.
  if (product.variantCount > 0 && !outOfStock) {
    return (
      <Button
        asChild
        variant="outline"
        className="mt-4 h-10 w-full rounded-xl border-primary/20 text-primary hover:bg-primary/5"
      >
        <Link
          href={productHref(product.id)}
          aria-label={`Choose options for ${product.name}`}
        >
          Choose options <ArrowUpRight className="size-4" aria-hidden="true" />
        </Link>
      </Button>
    )
  }

  async function handleAdd() {
    if (adding.current || outOfStock) return
    adding.current = true
    setPending(true)
    try {
      await add({ productId: product.id, quantity: 1, name: product.name })
    } catch {
      toast.error("Couldn't add to cart", { description: "Please try again." })
    } finally {
      adding.current = false
      setPending(false)
    }
  }

  return (
    <Button
      className="mt-4 h-10 w-full rounded-xl"
      disabled={outOfStock || pending}
      onClick={() => void handleAdd()}
      aria-label={
        outOfStock
          ? `${product.name} is out of stock`
          : `Add ${product.name} to cart`
      }
      aria-busy={pending}
    >
      {pending ? (
        <Loader2 className="size-4 animate-spin" aria-hidden="true" />
      ) : (
        <ShoppingCart className="size-4" aria-hidden="true" />
      )}
      {outOfStock ? "Out of stock" : pending ? "Adding…" : "Add to cart"}
    </Button>
  )
}
