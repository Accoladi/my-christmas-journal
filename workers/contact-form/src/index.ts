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
  phone?: string;
  message: string;
  prayer: boolean;
  conversation: boolean;
  website?: string;
  turnstileToken: string;
}

const jsonHeaders = { "Content-Type": "application/json; charset=utf-8" };

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

function buildEmailHtml(note: ContactNote, senderName: string, submittedAt: string): string {
  const safeName = escapeHtml(senderName);
  const safeEmail = escapeHtml(note.email.trim());
  const safePhone = escapeHtml(note.phone?.trim() ?? "");
  const safeMessage = escapeHtml(note.message.trim()).replace(/\r?\n/g, "<br>");
  const safeDate = escapeHtml(submittedAt);

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>New private note</title>
  </head>
  <body style="margin:0;padding:24px 12px;background:#f5ecdd;color:#241b17;font-family:Georgia,'Times New Roman',serif;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:640px;margin:0 auto;background:#fffaf1;border:1px solid #d8bd91;border-radius:14px;overflow:hidden;">
      <tr>
        <td style="padding:22px 28px;background:#690b16;border-bottom:3px solid #d5a947;color:#fff7e8;">
          <div style="font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#f0d78b;">My Christmas Journal</div>
          <div style="margin-top:7px;font-size:20px;">A private note</div>
        </td>
      </tr>
      <tr>
        <td style="padding:28px 28px 12px;">
          <h1 style="margin:0;color:#720d1a;font-size:26px;font-weight:normal;line-height:1.25;">A private note has arrived</h1>
          <p style="margin:9px 0 22px;color:#6d6255;font-family:Arial,sans-serif;font-size:13px;line-height:1.5;">Received ${safeDate}</p>
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px;line-height:1.5;">
            <tr>
              <td style="padding:9px 12px;border-top:1px solid #e7d8bd;color:#6d6255;width:38%;">Name</td>
              <td style="padding:9px 12px;border-top:1px solid #e7d8bd;color:#241b17;font-weight:bold;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding:9px 12px;border-top:1px solid #e7d8bd;color:#6d6255;">Email</td>
              <td style="padding:9px 12px;border-top:1px solid #e7d8bd;color:#241b17;">${safeEmail}</td>
            </tr>
            ${safePhone ? `<tr>
              <td style="padding:9px 12px;border-top:1px solid #e7d8bd;color:#6d6255;">Phone</td>
              <td style="padding:9px 12px;border-top:1px solid #e7d8bd;color:#241b17;">${safePhone}</td>
            </tr>` : ""}
            <tr>
              <td style="padding:9px 12px;border-top:1px solid #e7d8bd;color:#6d6255;">Prayer request</td>
              <td style="padding:9px 12px;border-top:1px solid #e7d8bd;color:#241b17;">${note.prayer ? "Yes" : "No"}</td>
            </tr>
            <tr>
              <td style="padding:9px 12px;border-top:1px solid #e7d8bd;border-bottom:1px solid #e7d8bd;color:#6d6255;">Would like a conversation</td>
              <td style="padding:9px 12px;border-top:1px solid #e7d8bd;border-bottom:1px solid #e7d8bd;color:#241b17;">${note.conversation ? "Yes" : "No"}</td>
            </tr>
          </table>
          <div style="margin-top:22px;padding:18px 20px;background:#f8efdf;border:1px solid #e3c99a;border-radius:10px;">
            <div style="margin-bottom:10px;color:#720d1a;font-size:17px;font-style:italic;">Their message</div>
            <div style="font-size:16px;line-height:1.65;white-space:normal;overflow-wrap:anywhere;">${safeMessage}</div>
          </div>
          <p style="margin:22px 0 12px;color:#6d6255;font-family:Arial,sans-serif;font-size:13px;line-height:1.5;">Reply to this email to respond directly to ${safeName}.</p>
        </td>
      </tr>
      <tr>
        <td style="padding:15px 28px;background:#f2e6d1;border-top:1px solid #dfc9a5;color:#756858;font-family:Arial,sans-serif;font-size:12px;line-height:1.5;">
          Sent privately through My Christmas Journal.
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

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
    (note.phone === undefined || (typeof note.phone === "string" && note.phone.length <= 32)) &&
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

    const senderName = input.name
      .trim()
      .replace(/[\u0000-\u001f\u007f]+/g, " ")
      .replace(/\s+/g, " ");
    const phone = input.phone?.replace(/[\u0000-\u001f\u007f]+/g, " ").trim() ?? "";
    const message = input.message
      .replace(/\r\n?/g, "\n")
      .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "")
      .trim();
    const submittedAt = new Date().toLocaleString("en-US", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "America/Los_Angeles",
    }) + " PT";
    const textContent = [
      "A private note was sent through My Christmas Journal.",
      "",
      `Name: ${senderName}`,
      `Email: ${input.email.trim()}`,
      ...(phone ? [`Phone: ${phone}`] : []),
      `Prayer request: ${input.prayer ? "Yes" : "No"}`,
      `Would like a conversation: ${input.conversation ? "Yes" : "No"}`,
      `Received: ${submittedAt}`,
      "",
      "Message:",
      message,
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
          replyTo: { email: input.email.trim(), name: senderName },
          subject: `New private note from ${senderName}`,
          htmlContent: buildEmailHtml({ ...input, phone, message }, senderName, submittedAt),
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
