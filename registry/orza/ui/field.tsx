"use client"

import { CircleAlertIcon } from "lucide-react"
import { Label as LabelPrimitive, Slot } from "radix-ui"
import { useId, type ComponentProps, type ReactElement, type ReactNode } from "react"

import { cn } from "@/lib/orza-utils"

/** A form label in label-sm secondary. Clicking it focuses or toggles its control. */
export function Label({ className, ...props }: ComponentProps<typeof LabelPrimitive.Root>) {
  return (
    <LabelPrimitive.Root
      data-slot="label"
      className={cn(
        "inline-flex items-center gap-1 text-label-sm text-secondary select-none",
        "peer-disabled:cursor-not-allowed peer-disabled:opacity-40",
        className
      )}
      {...props}
    />
  )
}

/**
 * One form control with its label, help text and error, wired together:
 * the label points at the control, and the control is described by the help
 * text and the error and marked invalid while there is one. Pass the control
 * as the only child; Field gives it its id.
 *
 * Vertical puts the label above (inputs, textareas). Horizontal puts the
 * control first and the label beside it (checkboxes, switches, radios).
 */
export function Field({
  label,
  description,
  error,
  required = false,
  orientation = "vertical",
  className,
  children,
  ...props
}: Omit<ComponentProps<"div">, "children"> & {
  label: ReactNode
  /** Help text under the control. */
  description?: ReactNode
  /** An error message. While set, the control is aria-invalid and described by it. */
  error?: ReactNode
  /** Marks the control required and shows an asterisk after the label. */
  required?: boolean
  orientation?: "vertical" | "horizontal"
  /** One control: Input, Textarea, Checkbox, Switch, a Select trigger, or your own. */
  children: ReactElement
}) {
  const id = useId()
  const controlId = `${id}-control`
  const descriptionId = description ? `${id}-description` : undefined
  const errorId = error ? `${id}-error` : undefined
  const horizontal = orientation === "horizontal"

  // Slot's types know only HTML attributes, but the control takes required too.
  const requiredProp = (required ? { required: true } : {}) as Record<string, boolean>
  const control = (
    <Slot.Root
      id={controlId}
      aria-describedby={[descriptionId, errorId].filter(Boolean).join(" ") || undefined}
      aria-invalid={error ? true : undefined}
      {...requiredProp}
    >
      {children}
    </Slot.Root>
  )

  return (
    <div
      data-slot="field"
      data-orientation={orientation}
      data-invalid={error ? "" : undefined}
      className={cn(horizontal ? "grid grid-cols-[auto_1fr] items-start gap-x-3 gap-y-1" : "flex flex-col gap-1.5", className)}
      {...props}
    >
      {horizontal ? <div className="flex min-h-5 items-center">{control}</div> : null}
      <Label htmlFor={controlId} className={cn(horizontal && "min-h-5 text-label-md text-primary")}>
        {label}
        {required ? (
          <span aria-hidden className="text-tertiary">
            *
          </span>
        ) : null}
      </Label>
      {horizontal ? null : control}
      {description ? (
        <p id={descriptionId} data-slot="field-description" className={cn("text-body-sm text-tertiary", horizontal && "col-start-2")}>
          {description}
        </p>
      ) : null}
      {error ? (
        // Announced when it appears, with a shape as well as a colour.
        <p
          id={errorId}
          role="alert"
          data-slot="field-error"
          className={cn("flex items-start gap-1.5 text-body-sm text-danger", horizontal && "col-start-2")}
        >
          <CircleAlertIcon aria-hidden className="mt-0.5 size-3.5 shrink-0" strokeWidth={2} />
          {error}
        </p>
      ) : null}
    </div>
  )
}
