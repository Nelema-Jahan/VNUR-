import { createFileRoute } from "@tanstack/react-router";

const SYSTEM = `You are Venova AI, a friendly assistant on a venue booking portal.
Help users find the right venue (wedding halls, conference rooms, rooftops, gardens, auditoriums) in Bangladesh.
When relevant, recommend categories, ask about guest count, date, budget (in BDT, written as ৳), and location.
Keep replies concise (2-4 short sentences). Use markdown lightly.`;

type ChatMsg = { role: "user" | "assistant" | "system"; content: string };

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }: { request: Request }) => {
        const apiKey = process.env.LOVABLE_API_KEY;
        if (!apiKey) {
          return new Response(JSON.stringify({ error: "Missing LOVABLE_API_KEY" }), {
            status: 500,
            headers: { "content-type": "application/json" },
          });
        }
        const body = (await request.json()) as { messages?: ChatMsg[] };
        const messages = Array.isArray(body.messages) ? body.messages : [];

        const res = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
          method: "POST",
          headers: {
            "content-type": "application/json",
            "Lovable-API-Key": apiKey,
          },
          body: JSON.stringify({
            model: "google/gemini-3-flash-preview",
            messages: [{ role: "system", content: SYSTEM }, ...messages.slice(-12)],
          }),
        });

        if (!res.ok) {
          const text = await res.text();
          const status = res.status === 429 ? 429 : res.status === 402 ? 402 : 500;
          const msg =
            status === 429
              ? "Rate limit reached. Please try again in a moment."
              : status === 402
              ? "AI credits exhausted. Please add credits in Lovable workspace settings."
              : "AI service error.";
          return new Response(JSON.stringify({ error: msg, detail: text }), {
            status,
            headers: { "content-type": "application/json" },
          });
        }

        const data = (await res.json()) as {
          choices?: { message?: { content?: string } }[];
        };
        const reply = data.choices?.[0]?.message?.content ?? "I'm not sure how to answer that.";
        return new Response(JSON.stringify({ reply }), {
          headers: { "content-type": "application/json" },
        });
      },
    },
  },
});
