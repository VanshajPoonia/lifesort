import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

const { sql } = vi.hoisted(() => ({ sql: vi.fn() }))

vi.mock("@/lib/neon-client", () => ({ neon: () => sql }))

import { checkAiUsageLimit } from "@/lib/ai-usage"

// First query is the user's own count for the route, second is today's total across all users.
function counts(userUsed: number, globalUsed: number) {
  sql.mockResolvedValueOnce([{ used: userUsed }]).mockResolvedValueOnce([{ used: globalUsed }])
}

describe("checkAiUsageLimit", () => {
  beforeEach(() => {
    sql.mockReset()
  })

  afterEach(() => {
    delete process.env.AI_GLOBAL_DAILY_LIMIT
  })

  it("allows a user under both their own limit and the global one", async () => {
    counts(3, 120)
    const result = await checkAiUsageLimit("user-1", "chat")
    expect(result.allowed).toBe(true)
    expect(result.remaining).toBe(47)
  })

  it("blocks everyone once the global daily total is reached", async () => {
    counts(0, 500)
    const result = await checkAiUsageLimit("user-1", "chat")
    expect(result.allowed).toBe(false)
    expect(result.remaining).toBe(0)
  })

  it("reads the global limit from AI_GLOBAL_DAILY_LIMIT", async () => {
    process.env.AI_GLOBAL_DAILY_LIMIT = "1000"
    counts(0, 900)
    expect((await checkAiUsageLimit("user-1", "chat")).allowed).toBe(true)
  })

  it("skips the global count when the user is already over their own limit", async () => {
    sql.mockResolvedValueOnce([{ used: 50 }])
    const result = await checkAiUsageLimit("user-1", "chat")
    expect(result.allowed).toBe(false)
    expect(sql).toHaveBeenCalledTimes(1)
  })

  it("blocks AI when the usage table is missing, since nothing could be counted", async () => {
    sql.mockRejectedValueOnce(Object.assign(new Error('relation "ai_usage_events" does not exist'), { code: "42P01" }))
    const result = await checkAiUsageLimit("user-1", "chat")
    expect(result.allowed).toBe(false)
    expect(result.disabled).toBe(true)
  })
})
