import { IconProps } from "@medusajs/icons/dist/types"
import clsx from "clsx"
import React from "react"

type MedusaIconProps = IconProps & {
  variant?: "base" | "subtle" | "muted"
}

export const ColoredMedusaIcon = ({
  className,
  variant = "base",
  ...props
}: MedusaIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={15}
      height={15}
      viewBox="0 0 64 64"
      fill="none"
      className={clsx(
        className,
        variant === "base" && "text-medusa-fg-base",
        variant === "subtle" && "text-medusa-fg-subtle",
        variant === "muted" && "text-medusa-fg-muted"
      )}
      {...props}
    >
      <path
        d="M21 14L32 8L49.5 18.2V45.8L32 56L14.5 45.8V27"
        stroke="currentColor"
        strokeWidth="7.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="32" r="8" fill="currentColor" />
    </svg>
  )
}
