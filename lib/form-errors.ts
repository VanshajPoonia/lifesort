// Plain words for a form when the request itself fails, not just when the server says no.
export function friendlyFormError(error: unknown, fallback: string) {
  if (error instanceof TypeError) return "Can't reach LifeSort. Check your connection and try again."
  if (error instanceof SyntaxError) return "Something went wrong on our side. Try again in a moment."
  return error instanceof Error && error.message ? error.message : fallback
}
