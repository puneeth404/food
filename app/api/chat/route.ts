import { NextResponse } from "next/server"
import { GoogleGenAI } from "@google/genai"
import { restaurants } from "@/lib/data"

export const runtime = "nodejs"

type ChatMessage = {
  role: "user" | "assistant"
  content: string
}

type GeminiRole = "user" | "model"

type GeminiContent = {
  role: GeminiRole
  parts: Array<{ text: string }>
}

function buildRestaurantContext() {
  // Keep this compact so we don't bloat prompts.
  return restaurants.map((r) => ({
    name: r.name,
    city: r.city,
    cuisine: r.cuisine,
    rating: r.rating,
    deliveryTime: r.deliveryTime,
    priceRange: r.priceRange,
    discount: r.discount,
    menu: r.menu.map((m) => ({
      name: m.name,
      price: m.price,
      isVeg: m.isVeg,
      isBestseller: m.isBestseller ?? false,
    })),
  }))
}

function isModelNotFoundError(err: unknown) {
  const message = err instanceof Error ? err.message : String(err)
  return (
    message.includes("NOT_FOUND") ||
    message.includes("is not found") ||
    message.includes("models/") ||
    message.includes("404")
  )
}

async function pickFallbackModel(ai: GoogleGenAI) {
  // Prefer a common fast model if it exists.
  const preferredOrder = ["models/gemini-2.0-flash", "gemini-2.0-flash", "gemini-2.5-flash", "gemini-2.5-pro"]

  const pager = await ai.models.list({ config: { pageSize: 100 } })
  const models = [...pager.page]

  // If first page doesn't include enough, iterate a bit more (avoid unbounded loop).
  let count = 0
  for await (const m of pager) {
    if (!models.includes(m)) models.push(m)
    count += 1
    if (count > 200) break
  }

  const candidates = models
    .filter((m) => (m.supportedActions ?? []).includes("generateContent"))
    .map((m) => m.name)
    .filter((name): name is string => typeof name === "string")

  for (const wanted of preferredOrder) {
    const match = candidates.find((c) => c === wanted)
    if (match) return match
  }

  // Otherwise pick any Gemini model that supports generateContent.
  const gemini = candidates.find((c) => c.includes("gemini"))
  return gemini || candidates[0] || null
}

export function GET() {
  return NextResponse.json({
    ok: true,
    message: "Use POST /api/chat with JSON { messages: [{ role: 'user'|'assistant', content: string }] }",
    modelHint: process.env.GEMINI_MODEL ?? "gemini-2.0-flash",
  })
}

export async function POST(req: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY
    if (!apiKey) {
      return NextResponse.json(
        { error: "Missing GEMINI_API_KEY. Add it to .env.local" },
        { status: 500 },
      )
    }

    const body = (await req.json()) as { messages?: ChatMessage[] }
    const messages = body.messages ?? []

    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json({ error: "No messages provided" }, { status: 400 })
    }

    const ai = new GoogleGenAI({ apiKey })

    const systemInstruction =
      "You are Food Finder AI, a helpful assistant inside a food discovery website. " +
      "Use the provided restaurant data when the user asks for recommendations, menus, prices, delivery times, deals, or cities/cuisines available. " +
      "If you cannot find the answer in the provided data, say so and ask a clarifying question. " +
      `Restaurant data (JSON): ${JSON.stringify(buildRestaurantContext())}`

    const contents: GeminiContent[] = messages
      .filter((m) => typeof m?.content === "string" && m.content.trim().length > 0)
      .map((m) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content }],
      }))

    const initialModel = process.env.GEMINI_MODEL || "gemini-2.0-flash"

    const generate = (model: string) =>
      ai.models.generateContent({
        model,
        contents,
        config: {
          systemInstruction,
          temperature: 0.4,
          maxOutputTokens: 512,
        },
      })

    let response
    try {
      response = await generate(initialModel)
    } catch (e) {
      if (!isModelNotFoundError(e)) throw e

      const fallback = await pickFallbackModel(ai)
      if (!fallback) throw e

      response = await generate(fallback)
    }

    return NextResponse.json({ reply: response.text ?? "" })
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
