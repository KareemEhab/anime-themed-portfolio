import { checkContact, readContact } from "@/lib/contact";

// Kareem's own mail service: https://github.com/KareemEhab/email-sender
const MAIL_API = process.env.MAIL_API_URL ?? "https://email-sender-six-phi.vercel.app/send";
const RECEIVER = process.env.CONTACT_RECEIVER ?? "kareem.e.a.hamouda@gmail.com";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "The message could not be read." }, { status: 400 });
  }

  // People never see this field, so anything in it came from a bot.
  if ((body as { website?: unknown } | null)?.website) return Response.json({ ok: true });

  const input = readContact(body);
  const errors = checkContact(input);
  if (Object.keys(errors).length > 0) return Response.json({ ok: false, errors }, { status: 400 });

  try {
    const response = await fetch(MAIL_API, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...input, receiver_email: RECEIVER }),
      signal: AbortSignal.timeout(12000),
    });
    if (!response.ok) throw new Error(`Mail service answered ${response.status}`);
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Contact form:", error);
    return Response.json({ ok: false, error: "The mail service did not answer." }, { status: 502 });
  }
}
