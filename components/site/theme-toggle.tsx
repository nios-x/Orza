"use client"

import { MoonIcon, SunIcon } from "lucide-react"
import { useSyncExternalStore } from "react"

import { Button } from "@/registry/orza/ui/button"

export const themeStorageKey = "orza-theme"

/** Runs before paint (see app/layout.tsx) so the stored theme never flashes. */
export const themeScript = `try{if(localStorage.getItem("${themeStorageKey}")==="light")document.documentElement.classList.add("light")}catch(e){}`

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
  return () => observer.disconnect()
}

const getTheme = () => (document.documentElement.classList.contains("light") ? "light" : "dark")

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getTheme, () => "dark")
  const next = theme === "light" ? "dark" : "light"

  function toggle() {
    document.documentElement.classList.toggle("light", next === "light")
    try {
      localStorage.setItem(themeStorageKey, next)
    } catch {}
  }

  return (
    <Button variant="ghost" size="icon-sm" onClick={toggle} aria-label={`Switch to ${next} theme`}>
      {theme === "light" ? <MoonIcon strokeWidth={1.5} /> : <SunIcon strokeWidth={1.5} />}
    </Button>
  )
}
