interface Env {
  BREVO_API_KEY: string;
  BREVO_SENDER_EMAIL: string;
  BREVO_RECIPIENT_EMAIL: string;
  ALLOWED_ORIGINS: string;
  TURNSTILE_SECRET_KEY?: string;
}

interface ContactNote {
  name: string;
  email: string;
  message: string;
  prayer: boolean;
  conversation: boolean;
  website?: string;
  turnstileToken: string;
}

const jsonHeaders = { "Content-Type": "application/json; charset=utf-8" };

function response(body: object, status: number, origin?: string, allowedOrigin?: string) {
  const headers = new Headers(jsonHeaders);
  headers.set("Cache-Control", "no-store");
  if (origin && allowedOrigin) {
    headers.set("Access-Control-Allow-Origin", origin);
    headers.set("Vary", "Origin");
  }
  return new Response(JSON.stringify(body), { status, headers });
}

function validNote(value: unknown): value is ContactNote {
  if (!value || typeof value !== "object") return false;
  const note = value as Partial<ContactNote>;
  return (
    typeof note.name === "string" &&
    note.name.trim().length > 0 &&
    note.name.length <= 100 &&
    typeof note.email === "string" &&
    note.email.length <= 254 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(note.email) &&
    typeof note.message === "string" &&
    note.message.trim().length > 0 &&
    note.message.length <= 5000 &&
    typeof note.prayer === "boolean" &&
    typeof note.conversation === "boolean" &&
    (note.website === undefined || typeof note.website === "string") &&
    typeof note.turnstileToken === "string" &&
    note.turnstileToken.length > 0 &&
    note.turnstileToken.length <= 2048
  );
}

const contactFormWorker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    const origin = request.headers.get("Origin") ?? "";
    const allowedOrigins = env.ALLOWED_ORIGINS.split(",").map((item) => item.trim());
    const allowedOrigin = allowedOrigins.includes(origin) ? origin : undefined;

    if (!allowedOrigin) return response({ ok: false, error: "Origin not allowed." }, 403);

    if (request.method === "OPTIONS") {
      const headers = new Headers({
        ...jsonHeaders,
        "Access-Control-Allow-Origin": allowedOrigin,
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
        "Access-Control-Max-Age": "86400",
        Vary: "Origin",
      });
      return new Response(null, { status: 204, headers });
    }

    if (request.method !== "POST") {
      return response({ ok: false, error: "Method not allowed." }, 405, origin, allowedOrigin);
    }

    const contentLength = Number(request.headers.get("Content-Length") ?? 0);
    if (contentLength > 12_000) {
      return response({ ok: false, error: "Message is too large." }, 413, origin, allowedOrigin);
    }

    let input: unknown;
    try {
      input = await request.json();
    } catch {
      return response({ ok: false, error: "Invalid request." }, 400, origin, allowedOrigin);
    }

    if (!validNote(input)) {
      return response({ ok: false, error: "Please check the form fields." }, 400, origin, allowedOrigin);
    }

    // Quietly discard bot submissions caught by the honeypot.
    if (input.website?.trim()) return response({ ok: true }, 200, origin, allowedOrigin);

    if (!env.TURNSTILE_SECRET_KEY) {
      return response({ ok: false, error: "Form verification is not configured." }, 503, origin, allowedOrigin);
    }

    let verification: {
      success?: boolean;
      hostname?: string;
      action?: string;
    };
    try {
      const verifyResponse = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          secret: env.TURNSTILE_SECRET_KEY,
          response: input.turnstileToken,
        }),
      });
      if (!verifyResponse.ok) throw new Error("Turnstile verification failed");
      verification = await verifyResponse.json();
    } catch {
      return response({ ok: false, error: "Form verification is unavailable." }, 502, origin, allowedOrigin);
    }

    const expectedHostname = new URL(origin).hostname;
    if (
      !verification.success ||
      verification.hostname !== expectedHostname ||
      verification.action !== "private_note"
    ) {
      return response({ ok: false, error: "Please complete the security check again." }, 403, origin, allowedOrigin);
    }

    const textContent = [
      "A private note was sent through My Christmas Journal.",
      "",
      `Name: ${input.name.trim()}`,
      `Email: ${input.email.trim()}`,
      `Prayer request: ${input.prayer ? "Yes" : "No"}`,
      `Would like a conversation: ${input.conversation ? "Yes" : "No"}`,
      "",
      "Message:",
      input.message.trim(),
    ].join("\n");

    let brevoResponse: Response;
    try {
      brevoResponse = await fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: {
          accept: "application/json",
          "api-key": env.BREVO_API_KEY,
          "content-type": "application/json",
        },
        body: JSON.stringify({
          sender: { name: "My Christmas Journal", email: env.BREVO_SENDER_EMAIL },
          to: [{ email: env.BREVO_RECIPIENT_EMAIL, name: "Randall Bayne" }],
          replyTo: { email: input.email.trim(), name: input.name.trim() },
          subject: "A private note from My Christmas Journal",
          textContent,
          tags: ["private-note-form"],
        }),
      });
    } catch {
      return response({ ok: false, error: "Email service is unavailable." }, 502, origin, allowedOrigin);
    }

    if (!brevoResponse.ok) {
      // Keep provider responses and message contents out of public error responses.
      return response({ ok: false, error: "Email could not be sent." }, 502, origin, allowedOrigin);
    }

    return response({ ok: true }, 200, origin, allowedOrigin);
  },
};

export default contactFormWorker;
