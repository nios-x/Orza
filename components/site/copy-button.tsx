"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/orza-utils";

/** Copies `value`; the icon turns into a check for 1.5s (DESIGN.md, Code block). */
export function CopyButton({
  value,
  label = "Copy",
  className,
}: {
  value: string;
  label?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      return;
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1500);
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? "Copied" : label}
      className={cn(
        "inline-flex size-8 shrink-0 items-center justify-center rounded-sm text-tertiary transition-colors",
        "hover:bg-surface-raised hover:text-primary active:scale-[0.98]",
        className
      )}
    >
      {copied ? (
        <Check aria-hidden className="size-4 text-success" strokeWidth={1.5} />
      ) : (
        <Copy aria-hidden className="size-4" strokeWidth={1.5} />
      )}
      <span role="status" className="sr-only">
        {copied ? "Copied to clipboard" : ""}
      </span>
    </button>
  );
}
