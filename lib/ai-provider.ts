import { createGoogleGenerativeAI } from "@ai-sdk/google"

export const gemini = createGoogleGenerativeAI({
  apiKey: process.env.GEMINI_API_KEY ?? "",
})

export const GEMINI_FLASH_MODEL = "gemini-3.5-flash"

// Ceiling per Gemini reply, thinking included. Well above what any feature needs, so a runaway reply stays cheap.
export const AI_MAX_OUTPUT_TOKENS = 8192
