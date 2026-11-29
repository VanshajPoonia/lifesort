import { describe, expect, it } from "vitest"

import { friendlyFormError } from "@/lib/form-errors"

describe("friendlyFormError", () => {
  it("explains a failed request", () => {
    expect(friendlyFormError(new TypeError("Failed to fetch"), "Failed")).toMatch(/Check your connection/)
  })

  it("explains a reply that is not JSON", () => {
    expect(friendlyFormError(new SyntaxError("Unexpected token <"), "Failed")).toMatch(/our side/)
  })

  it("keeps the server's own message", () => {
    expect(friendlyFormError(new Error("Invalid credentials"), "Failed")).toBe("Invalid credentials")
  })

  it("falls back for anything else", () => {
    expect(friendlyFormError("nope", "Failed to login")).toBe("Failed to login")
  })
})
