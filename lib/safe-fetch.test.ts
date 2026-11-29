import { afterEach, describe, expect, it, vi } from "vitest"

import { safeFetch } from "@/lib/safe-fetch"

afterEach(() => {
  vi.unstubAllGlobals()
})

describe("safeFetch address checks", () => {
  const blocked = [
    "https://127.0.0.1/",
    "https://10.1.2.3/",
    "https://169.254.169.254/",
    "https://[::1]/",
    "https://[::]/",
    "https://[::ffff:127.0.0.1]/",
    "https://[::ffff:169.254.169.254]/",
    "https://[fd00::1]/",
    "https://[fe80::1]/",
    "https://[64:ff9b::7f00:1]/",
  ]

  it.each(blocked)("refuses %s without calling fetch", async (url) => {
    const fetchMock = vi.fn()
    vi.stubGlobal("fetch", fetchMock)
    await expect(safeFetch(url)).rejects.toMatchObject({ code: "PRIVATE_IP_BLOCKED" })
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it.each(["https://93.184.216.34/", "https://[2606:4700:4700::1111]/", "https://[::ffff:93.184.216.34]/"])(
    "lets public address %s through",
    async (url) => {
      const fetchMock = vi.fn().mockResolvedValue(new Response("ok"))
      vi.stubGlobal("fetch", fetchMock)
      await expect(safeFetch(url)).resolves.toMatchObject({ status: 200, text: "ok" })
      expect(fetchMock).toHaveBeenCalledTimes(1)
    },
  )

  it("refuses plain http", async () => {
    await expect(safeFetch("http://93.184.216.34/")).rejects.toMatchObject({ code: "UNSUPPORTED_PROTOCOL" })
  })
})
