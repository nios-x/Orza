"use client"

import { CheckIcon, SparklesIcon } from "lucide-react"
import { useEffect, useRef, useState } from "react"

import { Button, type ButtonProps } from "@/registry/orza/ui/button"

/** Copies a ready-made prompt for coding agents (DESIGN.md, Agent-ready). */
export function CopyPromptButton({
  prompt,
  variant = "secondary",
  size = "sm",
  iconOnly = false,
  className,
  name,
}: {
  prompt: string
  name: string
  variant?: ButtonProps["variant"]
  size?: ButtonProps["size"]
  /** Just the icon, where space is short. */
  iconOnly?: boolean
  className?: string
}) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  async function copy() {
    try {
      await navigator.clipboard.writeText(prompt)
    } catch {
      return
    }
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 1500)
  }

  return (
    <Button
      variant={variant}
      size={size}
      onClick={copy}
      className={className}
      title={iconOnly ? "Copy prompt" : undefined}
      aria-label={`Copy prompt for ${name}`}
    >
      {copied ? <CheckIcon strokeWidth={1.5} className="text-success" /> : <SparklesIcon strokeWidth={1.5} />}
      {iconOnly ? null : copied ? "Copied" : "Copy prompt"}
      <span role="status" className="sr-only">
        {copied ? "Prompt copied to clipboard" : ""}
      </span>
    </Button>
  )
}
