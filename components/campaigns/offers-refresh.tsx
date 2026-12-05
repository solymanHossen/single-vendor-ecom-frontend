"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

/** Refresh at campaign boundaries and pick up dashboard edits in open tabs. */
export function OffersRefresh({ boundaries }: { boundaries: string[] }) {
  const router = useRouter()
  const scheduleKey = boundaries.join(",")
  useEffect(() => {
    let lastRefresh = 0
    const refresh = () => {
      if (
        document.visibilityState !== "visible" ||
        Date.now() - lastRefresh < 1000
      )
        return
      lastRefresh = Date.now()
      router.refresh()
    }
    const next = scheduleKey
      .split(",")
      .map(Date.parse)
      .filter((time) => time > Date.now())
      .sort((a, b) => a - b)[0]
    const boundaryTimer = next
      ? window.setTimeout(
          refresh,
          Math.min(next - Date.now() + 250, 2_147_483_647)
        )
      : undefined
    const poll = window.setInterval(refresh, 60_000)
    window.addEventListener("focus", refresh)
    document.addEventListener("visibilitychange", refresh)
    return () => {
      window.clearTimeout(boundaryTimer)
      window.clearInterval(poll)
      window.removeEventListener("focus", refresh)
      document.removeEventListener("visibilitychange", refresh)
    }
  }, [router, scheduleKey])
  return null
}
