import React from "react"
import { describe, expect, test } from "vitest"
import { render } from "@testing-library/react"
import { ColoredMedusaIcon } from ".."

describe("ColoredMedusaIcon", () => {
  test("renders the selected open-loop brand mark", () => {
    const { container } = render(<ColoredMedusaIcon data-testid="brand-icon" />)

    const icon = container.querySelector("svg")
    const path = container.querySelector("path")
    const dot = container.querySelector("circle")

    expect(icon).toBeInTheDocument()
    expect(icon).toHaveAttribute("viewBox", "0 0 64 64")
    expect(path).toBeInTheDocument()
    expect(path).toHaveAttribute(
      "d",
      "M21 14L32 8L49.5 18.2V45.8L32 56L14.5 45.8V27"
    )
    expect(dot).toBeInTheDocument()
  })

  test("applies the base variant color by default", () => {
    const { container } = render(<ColoredMedusaIcon />)

    const icon = container.querySelector("svg")

    expect(icon).toHaveClass("text-medusa-fg-base")
    expect(icon).not.toHaveClass("text-medusa-fg-subtle")
  })

  test("applies the requested variant color class", () => {
    const { container } = render(<ColoredMedusaIcon variant="muted" />)

    const icon = container.querySelector("svg")

    expect(icon).toHaveClass("text-medusa-fg-muted")
    expect(icon).not.toHaveClass("text-medusa-fg-base")
  })
})
