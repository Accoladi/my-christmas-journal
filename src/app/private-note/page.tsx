"use client";

import Link from "next/link";
import { FormEvent, useEffect, useRef, useState } from "react";

type TurnstileRenderOptions = {
  sitekey: string;
  action: string;
  theme: "light";
  callback: (token: string) => void;
  "expired-callback": () => void;
  "error-callback": () => void;
};

declare global {
  interface Window {
    turnstile?: {
      render: (container: HTMLElement, options: TurnstileRenderOptions) => string;
      reset: (widgetId?: string) => void;
      remove: (widgetId: string) => void;
    };
  }
}

function TreeIcon() {
  return (
    <svg viewBox="0 0 32 42" aria-hidden="true">
      <path d="M16 1 7 14h5L4 25h7L2 37h11v4h6v-4h11l-9-12h7L20 14h5z" />
    </svg>
  );
}

function HollyDivider() {
  return (
    <div className={"private-note-divider"} aria-hidden="true">
      <span />
      <svg viewBox="0 0 54 34">
        <path d="M26 28C20 20 12 14 4 10c9-3 17 1 23 8 6-7 14-11 23-8-8 4-16 10-22 18" />
        <circle cx="25" cy="24" r="3" />
        <circle cx="31" cy="24" r="3" />
        <circle cx="28" cy="29" r="3" />
      </svg>
      <span />
    </div>
  );
}

export default function PrivateNotePage() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileReady, setTurnstileReady] = useState(false);
  const [turnstileError, setTurnstileError] = useState(false);
  const turnstileContainer = useRef<HTMLDivElement>(null);
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  useEffect(() => {
    if (!siteKey || !turnstileContainer.current) return;

    let widgetId: string | undefined;
    let cancelled = false;
    const container = turnstileContainer.current;
    const scriptUrl = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    let script = document.querySelector<HTMLScriptElement>(`script[src="${scriptUrl}"]`);

    const renderWidget = () => {
      if (cancelled || !window.turnstile || widgetId) return;
      widgetId = window.turnstile.render(container, {
        sitekey: siteKey,
        action: "private_note",
        theme: "light",
        callback: (token) => {
          setTurnstileToken(token);
          setTurnstileError(false);
        },
        "expired-callback": () => setTurnstileToken(""),
        "error-callback": () => {
          setTurnstileToken("");
          setTurnstileError(true);
        },
      });
      setTurnstileReady(true);
    };

    if (window.turnstile) {
      renderWidget();
    } else {
      if (!script) {
        script = document.createElement("script");
        script.src = scriptUrl;
        script.async = true;
        script.defer = true;
        document.head.append(script);
      }
      script.addEventListener("load", renderWidget);
      script.addEventListener("error", () => setTurnstileError(true), { once: true });
    }

    return () => {
      cancelled = true;
      script?.removeEventListener("load", renderWidget);
      if (widgetId) window.turnstile?.remove(widgetId);
      setTurnstileReady(false);
    };
  }, [siteKey]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const endpoint = process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT;
    if (!endpoint) {
      setStatus("error");
      setStatusMessage("The contact form is not connected yet. Your message was not sent.");
      return;
    }
    if (!siteKey || !turnstileToken) {
      setStatus("error");
      setStatusMessage("Please complete the security check before sending your note.");
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      message: String(formData.get("message") ?? ""),
      prayer: formData.get("prayer") === "on",
      conversation: formData.get("conversation") === "on",
      website: String(formData.get("website") ?? ""),
      turnstileToken,
    };

    setStatus("sending");
    setStatusMessage("Sending your note…");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { ok?: boolean };
      if (!response.ok || !result.ok) throw new Error("Submission failed");

      form.reset();
      setTurnstileToken("");
      window.turnstile?.reset();
      setStatus("sent");
      setStatusMessage("Your note has been sent. Thank you for reaching out.");
    } catch {
      setTurnstileToken("");
      window.turnstile?.reset();
      setStatus("error");
      setStatusMessage("Your note could not be sent. Please try again in a little while.");
    }
  }

  return (
    <main className={"private-note-page"}>
      <header className={"private-note-header"}>
        <Link
          className={"private-note-brand"}
          href="/"
          aria-label="My Christmas Journal home"
        >
          <TreeIcon />
          <span>My Christmas Journal</span>
        </Link>
        <nav className={"private-note-nav"} aria-label="Main navigation">
          <Link href="/">Home</Link>
          <Link href="/story">My Story</Link>
          <Link href="/preface">Preface</Link>
          <Link href="/journal">The Journal</Link>
          <Link
            className={"private-note-active"}
            aria-current="page"
            href="/private-note/"
          >
            Private Note
          </Link>
        </nav>
      </header>

      <div className={"private-note-paper"}>
        <div className={"private-note-bottom-art"} aria-hidden="true" />
        <section className={"private-note-intro"} aria-labelledby="private-note-title">
          <h1 id="private-note-title">You Don’t Have to Carry It Alone</h1>
          <p className={"private-note-verse"}>
            “Carry each other’s burdens, and in this way, you will fulfill the law of
            Christ.”
            <br />
            <span>— Galatians 6:2</span>
          </p>
          <HollyDivider />
          <p className={"private-note-welcome"}>Christmas can be a season of extraordinary joy.</p>
          <p className={"private-note-welcome private-note-welcome-second"}>
            But it can also be a season when the burdens we carry seem particularly heavy.
          </p>
        </section>

        <div className={"private-note-columns"}>
          <section className={"private-note-letter"} aria-label="A personal invitation">
            <p className="private-note-letter-welcome">
              Perhaps something you have read or heard on MyChristmasJournal.com has
              touched something deeply personal in your life.
            </p>
            <p>
              Perhaps you are facing circumstances you have not felt comfortable sharing
              with anyone.
            </p>
            <p>
              Perhaps you have questions about God, about faith, or about where life has
              taken you.
            </p>
            <p>Perhaps you simply need someone to listen.</p>
            <p className="private-note-letter-invitation">
              Whatever brings you to this page, I want you to feel welcome to reach out
              to me.
            </p>
            <p>If you would like me to pray for you, it would be my privilege.</p>
            <p>
              If you would like to share something that is on your heart, I would be
              honored to listen.
            </p>
            <p>
              And if you would like to have a personal conversation with me, please let
              me know.
            </p>
          </section>

          <form className={"private-note-form"} onSubmit={handleSubmit}>
            <label htmlFor="note-name">Name</label>
            <input
              id="note-name"
              name="name"
              autoComplete="name"
              placeholder="Your name"
              maxLength={100}
              required
            />
            <label htmlFor="note-email">Email</label>
            <input
              id="note-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="Your email address"
              maxLength={254}
              required
            />
            <label htmlFor="note-phone">Phone <span>(optional)</span></label>
            <input
              id="note-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="Your phone number"
              maxLength={32}
              aria-describedby="note-phone-hint"
            />
            <p id="note-phone-hint" className="private-note-field-hint">
              Leave your number if you’d like Randall to call you.
            </p>
            <label htmlFor="note-message">Message</label>
            <textarea
              id="note-message"
              name="message"
              placeholder="Share what’s on your heart..."
              maxLength={5000}
              required
              rows={4}
            />
            <div className="private-note-honeypot" aria-hidden="true">
              <label htmlFor="note-website">Leave this field empty</label>
              <input
                id="note-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>
            <label className={"private-note-check"}>
              <input type="checkbox" name="prayer" />
              <span>
                I have an unspoken prayer request — Please just speak my name before the
                Lord in your prayers
              </span>
            </label>
            <label className={"private-note-check"}>
              <input type="checkbox" name="conversation" />
              <span>I would like to speak with you</span>
            </label>
            <div className="private-note-turnstile">
              {siteKey ? (
                <>
                  <div ref={turnstileContainer} />
                  <p className="private-note-verification-hint" aria-live="polite">
                    {turnstileError
                      ? "The security check couldn’t load. Please refresh and try again."
                      : !turnstileReady
                        ? "Loading security check…"
                        : !turnstileToken
                          ? "Complete the security check to send your note."
                          : "Security check complete."}
                  </p>
                </>
              ) : (
                <p className="private-note-verification-hint" role="status">
                  The security check is not configured yet. Your note cannot be sent.
                </p>
              )}
            </div>
            <button className={"private-note-submit"} type="submit" disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : "Send Private Note"}
            </button>
            <p
              className={`private-note-status private-note-status-${status}`}
              aria-live="polite"
              role={status === "error" ? "alert" : "status"}
              aria-busy={status === "sending"}
            >
              {statusMessage}
            </p>
          </form>
        </div>

        <footer className={"private-note-privacy"}>
          <h2>
            <span />A Personal Promise of Privacy
            <span />
          </h2>
          <p>
            I recognize the trust you place in me when you share something personal.
          </p>
          <p>
            Your message, your prayer request, and the circumstances you share with me
            will be treated with the utmost respect and discretion.
          </p>
          <p>
            I will not publish, distribute, or voluntarily share your correspondence with
            anyone else. What you share with me will remain private between us, except
            where disclosure is legally required or necessary to protect someone from
            serious harm.
          </p>
          <p>
            Your note is sent through Brevo, our email delivery provider, and is not
            stored on this website.
          </p>
          <p>Christmas is the celebration of a God who chose to come near.</p>
          <p className="private-note-emmanuel">Emmanuel.<br />God with us.</p>
          <p>
            He came into a world filled with hurting, frightened, lonely, and uncertain
            people to remind them that they had not been forgotten.
          </p>
          <p>And neither have you.</p>
          <p>
            Perhaps one of the most meaningful gifts we can give one another this
            Christmas is the willingness to listen, to pray, and to help carry a burden
            that someone has been carrying alone.
          </p>
          <p>It would be my privilege to help carry yours.</p>
          <p className={"private-note-blessing"}>Christmas blessings,</p>
          <p className={"private-note-signature"}>Randall Bayne</p>
        </footer>
      </div>
    </main>
  );
}
