import { useState, useRef, useEffect } from "react";

type Msg = { role: "assistant" | "user"; content: string };

const QUICK = ["Wedding hall for 200 guests", "Conference room with AV", "Rooftop for a birthday"];

export function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    { role: "assistant", content: "Hi! I'm Venova AI ✦ Tell me about your event — guest count, date, and vibe — and I'll help you find the perfect venue." },
  ]);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, open, busy]);

  async function send(text: string) {
    if (!text.trim() || busy) return;
    const next: Msg[] = [...msgs, { role: "user", content: text }];
    setMsgs(next);
    setInput("");
    setBusy(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMsgs((m) => [...m, { role: "assistant", content: data.error || "Something went wrong." }]);
      } else {
        setMsgs((m) => [...m, { role: "assistant", content: data.reply }]);
      }
    } catch {
      setMsgs((m) => [...m, { role: "assistant", content: "Network error — please try again." }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <button
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full bg-gradient-to-br from-primary to-primary-deep text-primary-foreground shadow-[var(--shadow-glow)] flex items-center justify-center text-2xl hover:scale-105 transition-transform"
        aria-label="Open AI assistant"
      >
        {open ? "×" : "✦"}
      </button>

      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-[min(92vw,400px)] bg-surface border border-border rounded-xl overflow-hidden shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="bg-primary-deep px-4 py-3 flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-primary/40 text-primary-foreground flex items-center justify-center text-sm">✦</div>
            <div>
              <div className="text-sm font-medium text-white">Venova AI</div>
              <div className="text-[11px] text-white/60 flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-success" /> Powered by AI
              </div>
            </div>
          </div>

          <div ref={bodyRef} className="h-80 overflow-y-auto p-3 flex flex-col gap-2.5 bg-muted/40">
            {msgs.map((m, i) => (
              <div key={i} className={`max-w-[85%] ${m.role === "user" ? "self-end" : "self-start"}`}>
                <div
                  className={`px-3 py-2 text-sm rounded-2xl whitespace-pre-wrap ${
                    m.role === "user"
                      ? "bg-primary text-primary-foreground rounded-br-sm"
                      : "bg-surface border border-border text-foreground rounded-bl-sm"
                  }`}
                >
                  {m.content}
                </div>
                {i === 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {QUICK.map((q) => (
                      <button
                        key={q}
                        onClick={() => send(q)}
                        className="bg-surface border border-primary/30 text-primary text-xs rounded-full px-3 py-1 hover:bg-primary-soft transition-colors"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {busy && (
              <div className="self-start max-w-[85%]">
                <div className="px-3 py-2 text-sm rounded-2xl bg-surface border border-border text-muted-foreground rounded-bl-sm">
                  <span className="inline-flex gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary animate-bounce" />
                    <span className="h-1.5 w-1.5 rounded-full bg-primary animate-bounce [animation-delay:0.15s]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-primary animate-bounce [animation-delay:0.3s]" />
                  </span>
                </div>
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => { e.preventDefault(); send(input); }}
            className="border-t border-border p-2.5 flex gap-2 bg-surface"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about venues, pricing, availability…"
              className="flex-1 border border-input rounded-full px-3.5 py-2 text-sm outline-none focus:border-primary bg-surface"
            />
            <button type="submit" disabled={busy} className="h-9 w-9 rounded-full bg-primary text-primary-foreground flex items-center justify-center disabled:opacity-50" aria-label="Send">
              ➤
            </button>
          </form>
        </div>
      )}
    </>
  );
}
