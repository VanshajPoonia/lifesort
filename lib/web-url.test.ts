import { describe, expect, it } from "vitest"

import { isHttpUrl } from "@/lib/web-url"

describe("isHttpUrl", () => {
  it("accepts web addresses", () => {
    expect(isHttpUrl("https://example.com/a?b=1")).toBe(true)
    expect(isHttpUrl("http://example.com")).toBe(true)
  })

  it("refuses script, data and file addresses", () => {
    expect(isHttpUrl("javascript:alert(1)")).toBe(false)
    expect(isHttpUrl("  JavaScript:alert(1)")).toBe(false)
    expect(isHttpUrl("data:text/html,<b>x</b>")).toBe(false)
    expect(isHttpUrl("file:///etc/passwd")).toBe(false)
  })

  it("refuses anything that is not an address", () => {
    expect(isHttpUrl("")).toBe(false)
    expect(isHttpUrl("example.com")).toBe(false)
    expect(isHttpUrl(null)).toBe(false)
  })
})
