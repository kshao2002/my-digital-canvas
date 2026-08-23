import { createFileRoute } from "@tanstack/react-router";
import { Resend } from "resend";

const TO_EMAIL = "kshao2002@gmail.com";
const MAX_LEN = 5000;

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

export const Route = createFileRoute("/api/contact")({
  server: {
    handlers: {
      POST: async ({ request }: { request: Request }) => {
        let payload: unknown;
        try {
          payload = await request.json();
        } catch {
          return json({ error: "Invalid request body." }, 400);
        }

        const { name, email, message, website } = (payload ?? {}) as Record<string, unknown>;

        // Honeypot: real visitors never fill this hidden field; bots often do.
        if (typeof website === "string" && website.trim() !== "") {
          return json({ ok: true });
        }

        if (
          typeof name !== "string" || !name.trim() ||
          typeof email !== "string" || !email.trim() ||
          typeof message !== "string" || !message.trim()
        ) {
          return json({ error: "Name, email, and message are all required." }, 400);
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
          return json({ error: "That email address doesn't look right." }, 400);
        }

        if (name.length > 200 || email.length > 200 || message.length > MAX_LEN) {
          return json({ error: "One of the fields is too long." }, 400);
        }

        const apiKey = process.env.RESEND_API_KEY;
        if (!apiKey) {
          console.error("RESEND_API_KEY is not set — contact form cannot send email.");
          return json({ error: "The contact form isn't configured yet. Email kshao2002@gmail.com directly." }, 500);
        }

        const resend = new Resend(apiKey);
        const escape = (s: string) =>
          s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

        try {
          const { error } = await resend.emails.send({
            from: "Website contact form <onboarding@resend.dev>",
            to: TO_EMAIL,
            replyTo: email,
            subject: `New message from ${name} via kevinshao.com`,
            text: `From: ${name} <${email}>\n\n${message}`,
            html: `<p><strong>From:</strong> ${escape(name)} &lt;${escape(email)}&gt;</p><p>${escape(message).replace(/\n/g, "<br>")}</p>`,
          });

          if (error) {
            console.error("Resend error:", error);
            return json({ error: "Couldn't send that. Try emailing kshao2002@gmail.com directly." }, 502);
          }

          return json({ ok: true });
        } catch (err) {
          console.error("Contact form send failed:", err);
          return json({ error: "Couldn't send that. Try emailing kshao2002@gmail.com directly." }, 500);
        }
      },
    },
  },
});
