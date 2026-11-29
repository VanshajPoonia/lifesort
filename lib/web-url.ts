// True only for http and https addresses, so a saved link can never be a script address.
export function isHttpUrl(value: unknown): value is string {
  if (typeof value !== "string") return false
  try {
    const { protocol } = new URL(value.trim())
    return protocol === "http:" || protocol === "https:"
  } catch {
    return false
  }
}
