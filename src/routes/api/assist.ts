import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/assist")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const key = process.env.XAI_API_KEY;
        if (!key) {
          return Response.json({ ok: false, error: "Помощник недоступен в этой среде" }, { status: 503 });
        }
        let body: { text?: string; mode?: string };
        try {
          body = await request.json();
        } catch {
          return Response.json({ ok: false, error: "Некорректный запрос" }, { status: 400 });
        }
        const text = String(body.text || "").trim().slice(0, 4000);
        if (text.length < 2) return Response.json({ ok: false, error: "Слишком короткий текст" }, { status: 400 });
        const mode = body.mode === "image" ? "кадр" : "видео";
        const res = await fetch("https://api.x.ai/v1/chat/completions", {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
          body: JSON.stringify({
            model: "grok-4.5",
            max_tokens: 500,
            temperature: 0.6,
            messages: [
              {
                role: "system",
                content:
                  "Ты помощник постановщика. Перепиши заметку в один цельный промт на языке исходного текста. Для видео: субъект, действие, камера, свет, стиль, без меток и списков. Для кадра: композиция, свет, стиль. Без кавычек и пояснений.",
              },
              { role: "user", content: `Режим: ${mode}\n\n${text}` },
            ],
          }),
        });
        if (!res.ok) return Response.json({ ok: false, error: `Ошибка модели ${res.status}` }, { status: 502 });
        const json = (await res.json()) as { choices?: { message?: { content?: string } }[] };
        const out = String(json.choices?.[0]?.message?.content || "").trim();
        if (!out) return Response.json({ ok: false, error: "Пустой ответ" }, { status: 502 });
        return Response.json({ ok: true, text: out });
      },
    },
  },
});
