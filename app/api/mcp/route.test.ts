import { beforeEach, describe, expect, it, vi } from "vitest"

const { userForAccessToken } = vi.hoisted(() => ({ userForAccessToken: vi.fn() }))
const { runConnectorTool } = vi.hoisted(() => ({ runConnectorTool: vi.fn() }))

vi.mock("@/lib/oauth-server", () => ({ userForAccessToken }))
vi.mock("@/lib/connector-tools", () => ({ CONNECTOR_TOOLS: [], runConnectorTool }))

import { POST } from "@/app/api/mcp/route"

const post = (body: unknown, token = "good-token") =>
  new Request("http://localhost/api/mcp", {
    method: "POST",
    headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
    body: JSON.stringify(body),
  })

describe("POST /api/mcp", () => {
  beforeEach(() => {
    userForAccessToken.mockReset()
    runConnectorTool.mockReset()
  })

  it("answers 401 without a valid token", async () => {
    userForAccessToken.mockResolvedValue(null)
    const response = await POST(post({ jsonrpc: "2.0", id: 1, method: "ping" }, "bad"))
    expect(response.status).toBe(401)
  })

  it("answers a single message", async () => {
    userForAccessToken.mockResolvedValue({ userId: "u1", clientId: "c1" })
    const response = await POST(post({ jsonrpc: "2.0", id: 1, method: "ping" }))
    expect(response.status).toBe(200)
    expect(await response.json()).toEqual({ jsonrpc: "2.0", id: 1, result: {} })
  })

  it("refuses a batch of more than 20 messages", async () => {
    userForAccessToken.mockResolvedValue({ userId: "u1", clientId: "c1" })
    const batch = Array.from({ length: 21 }, (_, index) => ({ jsonrpc: "2.0", id: index + 1, method: "ping" }))
    const response = await POST(post(batch))
    expect(response.status).toBe(400)
    expect(runConnectorTool).not.toHaveBeenCalled()
  })

  it("answers a batch of 20", async () => {
    userForAccessToken.mockResolvedValue({ userId: "u1", clientId: "c1" })
    const batch = Array.from({ length: 20 }, (_, index) => ({ jsonrpc: "2.0", id: index + 1, method: "ping" }))
    const response = await POST(post(batch))
    expect(response.status).toBe(200)
    expect(await response.json()).toHaveLength(20)
  })
})
