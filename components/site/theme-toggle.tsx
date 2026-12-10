"use client"

import { MoonIcon, SunIcon } from "lucide-react"
import { useSyncExternalStore } from "react"

import { themeStorageKey } from "@/lib/theme"
import { Button } from "@/registry/orza/ui/button"

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
  return () => observer.disconnect()
}

const getTheme = () => (document.documentElement.classList.contains("dark") ? "dark" : "light")

export function ThemeToggle({ className }: { className?: string }) {
  const theme = useSyncExternalStore(subscribe, getTheme, () => "light")
  const next = theme === "light" ? "dark" : "light"

  function toggle() {
    document.documentElement.classList.toggle("dark", next === "dark")
    try {
      localStorage.setItem(themeStorageKey, next)
    } catch {}
  }

  return (
    <Button variant="ghost" size="icon-sm" className={className} onClick={toggle} aria-label={`Switch to ${next} theme`}>
      {theme === "light" ? <MoonIcon strokeWidth={1.5} /> : <SunIcon strokeWidth={1.5} />}
    </Button>
  )
}
